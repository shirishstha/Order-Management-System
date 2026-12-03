const mongoose = require("mongoose");
const Product = require("../models/productModel");
const Order = require("../models/orderModel");

const createOrder = async (req, res) => {
    const session = await mongoose.startSession();
    try {
        const { items } = req.body;

        //validate items
        if (!Array.isArray(items) || items.length === 0) {
            return res.json({
                success: false,
                message: "Provide at least one item"
            });
        }

        //get customer id from authenticated user
        const customerId = req.user.id;

        //initiating transaction
        session.startTransaction();

        //get product ids
        const productIds = items.map(item => item.productId);

        //fetch products from database 
        const products = await Product.find({
            _id: { $in: productIds },
            isActive: true
        }).session(session);

        console.log(products);
        console.log(items);

        if (products.length !== items.length) {
            throw new Error("Some products are invalid or unavailable");
        }

        //ensure all products belong to the same wholesaler
        const wholesalerId = products[0].wholesalerId;

        const differentWholesaler = products.some(
            product => !product.wholesalerId.equals(wholesalerId)
        );

        if (differentWholesaler) {
            throw new Error("All products must belong to the same wholesaler");
        }

        //validate quantities and calculate order items 
        let totalAmount = 0;
        const orderItems = [];

        for (const item of items) {
            if (!mongoose.isValidObjectId(item.productId)) {
                throw new Error("Invalid Product id");
            }

            if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
                throw new Error("Quantity must be a postive integer");
            }

            const product = products.find(
                p => p._id.toString() === item.productId
            )

            if (product.stock < item.quantity) {
                throw new Error(`Insufficient stock for ${product.name}`);
            }

            const subtotal = product.price * item.quantity;
            totalAmount += subtotal;

            orderItems.push({
                productId: product._id,
                productName: product.name,
                quantity: item.quantity,
                price: product.price,
                subtotal
            });
        }

        //deduct the stock
        for (const item of items) {
            const result = await Product.updateOne(
                {
                    _id: item.productId,
                    isActive: true,
                    stock: { $gte: item.quantity }
                },
                {
                    $inc: { stock: -item.quantity }
                },
                { session }
            );

            if (result.modifiedCount !== 1) {//modified count tells how many rows was updated
                throw new Error("Insufficient stock or product not available");
            }
        }

        //create order
        const [newOrder] = await Order.create(
            [{
                customerId,
                wholesalerId,
                items: orderItems,
                totalAmount,
                status: "PLACED"
            }],
            { session }
        );

        //commit transaction
        await session.commitTransaction();

        return res.json({
            message: "order placed successfully",
            order: newOrder
        });

    } catch (error) {
        if (session.inTransaction()) {
            await session.abortTransaction();
        }
        res.json({
            success: false,
            message: error.message,
        });
    } finally {
        await session.endSession();
    }
};

const getOrders = async (req, res) => {
    try {
        let query = {};

        //get customer orders
        if (req.user.role === "CUSTOMER") {
            query = {
                customerId: req.user.id
            };
        }

        //get wholesaler order
        else if (req.user.role === "WHOLESALER") {
            query = {
                wholesalerId: req.user.id
            };
        }

        //get all orders for admin
        else if (req.user.role === "ADMIN") {
            query = {};
        }

        else {
            return res.json({
                success: false,
                message: "You are not authorized to view orders"
            });
        }

        const orders = await Order.find(query)
            .populate("customerId", "name email")
            .populate("wholesalerId", "name email")
            .sort({ createdAt: -1 });

        if (!orders || orders.length < 1) {
            return res.json({
                message: "There are no orders to show"
            })
        }


        return res.json({
            success: true,
            message: "Orders fetched sucessfully",
            orders
        });

    } catch (error) {
        return res.json({
            message: "Failed to fetch orders",
            error: error.message
        });
    }
};

const getSingleOrder = async (req, res) => {
    try {
        const { id } = req.params;
        let query = { _id: id };
        if (!mongoose.isValidObjectId(id)) {
            return res.json({
                success: false,
                message: "Order Id is invalid"
            })
        }

        //get customer orders
        if (req.user.role === "CUSTOMER") {
            query = {
                ...query,
                customerId: req.user.id
            };
        }

        //get wholesaler order
        else if (req.user.role === "WHOLESALER") {
            query = {
                ...query,
                wholesalerId: req.user.id
            };
        }

        //get all orders for admin
        else if (req.user.role === "ADMIN") {
            query = {
                ...query
            }
        }

        else {
            return res.json({
                success: false,
                message: "You are not authorized to view this order"
            });
        }

        const orders = await Order.findOne(query)
            .populate("customerId", "name email")
            .populate("wholesalerId", "name email")

        if (!orders || orders.length < 1) {
            return res.json({
                message: "There is no order with that id or you are unauthorized to view the order"
            })
        }

        return res.json({
            success: true,
            message: "Orders fetched sucessfully",
            orders
        });

    } catch (error) {
        return res.json({
            message: "Failed to fetch orders",
            error: error.message
        });
    }
};


const updateOrderStatus = async (req, res) => {
    const session = await mongoose.startSession();

    try {
        const { id } = req.params;
        const { status } = req.body;

        let filter = {};
        let newStatus;

        // customer can only cancel their own order
        if (req.user.role === "CUSTOMER") {
            filter = {
                _id: id,
                customerId: req.user.id,
                status: "PLACED"
            };

            newStatus = "CANCELLED";
        }

        // wholesaler can complete or cancel their own order
        else if (req.user.role === "WHOLESALER") {
            if (!["COMPLETED", "CANCELLED"].includes(status)) {
                return res.status(400).json({
                    message: "Invalid order status"
                });
            }

            filter = {
                _id: id,
                wholesalerId: req.user.id,
                status: "PLACED"
            };

            newStatus = status;
        }

        else {
            return res.status(403).json({
                message: "You are not authorized to perform this action."
            });
        }

        await session.startTransaction();

        const existingOrder = await Order.findById(id).lean();

        console.log("Existing order:", existingOrder);

        console.log("Wholesaler matches:",
            existingOrder?.wholesalerId?.toString() === req.user.id
        );

        console.log("Status matches:",
            existingOrder?.status === "PLACED"
        );

        // update only an order that is still PLACED
        const updatedOrder = await Order.findOneAndUpdate(
            filter,
            { $set: { status: newStatus } },
            {
                new: true,
                runValidators: true,
                session
            }
        );

        if (!updatedOrder) {
            throw new Error(
                "Order not found, unauthorized, or already processed"
            );
        }

        // restore stock only when the order is cancelled
        if (newStatus === "CANCELLED") {
            for (const item of updatedOrder.items) {
                const result = await Product.updateOne(
                    { _id: item.productId },
                    { $inc: { stock: item.quantity } },
                    { session }
                );

                if (result.matchedCount === 0) {
                    throw new Error(
                        `Product ${item.productName} was not found`
                    );
                }
            }
        }

        await session.commitTransaction();

        return res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            order: updatedOrder
        });

    } catch (error) {
        if (session.inTransaction()) {
            await session.abortTransaction();
        }

        return res.status(500).json({
            success: false,
            message: error.message
        });

    } finally {
        await session.endSession();
    }
};



exports.createOrder = createOrder;
exports.getOrders = getOrders;
exports.getSingleOrder = getSingleOrder;
exports.updateOrderStatus = updateOrderStatus;