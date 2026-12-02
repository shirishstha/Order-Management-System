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

module.exports = createOrder;