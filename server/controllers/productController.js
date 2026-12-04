
const Product = require("../models/productModel");
const createProductController = async (req, res) => {
    try {
        const { name, description, image, price = 0, stock = 0 } = req.body;

        //empty field validation 
        if (!name || !description) {
            res.send({
                success: false,
                message: "Name and Description should be given to the product."
            })
        }

        //if validation passed
        const product = await Product.create({
            name,
            description,
            price,
            stock,
            image,
            wholesalerId: req?.user?.id
        });
        res.send({
            success: true,
            message: "Product created successfully",
            product
        })
    } catch (error) {
        res.status(500).send({
            success: false,
            message: 'Error occcured while creating product',
            error
        })
    }
}

const getAllProductsController = async (req, res) => {
    try {
        let filter = {};
        if (req.user?.role === "ADMIN") {
            filter = {}
        }
        else if (req.user?.role === "WHOLESALER") {
            filter = {
                wholesalerId: req.user?.id
            }
        }
        else {
            filter = {
                isActive: true
            }
        }
        console.log(filter);
        const products = await Product.find(filter)
            .populate("wholesalerId", "name email")
            .sort({ createdAt: -1 });

        res.send({
            success: true,
            message: "All products fetched successfully",
            products
        })

    } catch (error) {
        res.status(500).send({
            success: false,
            message: 'Error occcured while getting all products ',
            error
        })
    }
}

const getAProductWithIdController = async (req, res) => {
    try {
        const { id } = await req.params;
        const product = await Product.findOne({
            _id: id,
            isActive: true
        }).populate("wholesalerId", "name email");
        if (!product) {
            return res.send({
                success: false,
                message: 'There is no such product with that id'
            })
        }
        res.send({
            success: true,
            message: 'Product fetch successful',
            product
        })

    } catch (error) {
        console.log(error);
        res.send({
            success: false,
            message: 'Product fetch failed',
            error
        })
    }
}

const updateProductController = async (req, res) => {
    try {
        const { name, description, price, image, isActive = true } = req.body;
        const productId = req.params.id;

        //data validation
        if (!name) return res.send({ message: 'Name is required' });
        if (!description) return res.send({ message: 'Description is required' });
        if (!price) return res.send({ message: 'Price is required' });


        const product = await Product.findOneAndUpdate(
            {
                _id: productId,
                wholesalerId: req?.user?.id
            },
            {
                $set: {
                    name,
                    description,
                    price,
                    image,
                    isActive
                }
            },
            {
                new: true,
                runValidators: true
            }
        )

        if (!product) {
            return res.status(404).send({ message: 'Product doesnot exists' });
        }

        await product.save();
        res.status(200).send({
            success: true,
            message: 'Product updated successfully',
            product
        })


    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'Error while updating product',
            error
        })
    }
}

const deleteProductController = async (req, res) => {
    try {
        const { id } = req.params;

        let filter = { _id: id };

        // Wholesaler can delete only their own product
        if (req?.user?.role === "WHOLESALER" || true) {
            filter.wholesalerId = req?.user?.id;
        }

        //only deactivate product to keep trace for the history
        const deletedProduct = await Product.findOneAndUpdate(
            filter,
            { $set: { isActive: false } },
            { new: true }
        );

        if (!deletedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found or unauthorized"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

const updateStockController = async (req, res) => {
    try {
        const { id } = req.params;
        const { stock } = req.body;
        if (!stock || stock < 0) {
            return res.send({
                success: false,
                message: 'Invalid stock'
            })
        }

        //updating stock of the product 
        const product = await Product.findOneAndUpdate(
            {
                _id: id,
                wholesalerId: req?.user?.id
            },
            {
                $set: {
                    stock
                }
            },
            {
                new: true,
                runValidators: true
            }
        )
        if (!product) {
            return res.status(404).send({ message: 'Product doesnot exists' });
        }

        await product.save();
        res.status(200).send({
            success: true,
            message: 'Stock updated successfully',
            product
        })


    } catch (error) {
        res.send({
            success: false,
            message: "something went wrong while updating stock",
            error
        })
    }
}



exports.createProductController = createProductController;
exports.getAllProductsController = getAllProductsController;
exports.getAProductWithIdController = getAProductWithIdController;
exports.updateProductController = updateProductController;
exports.deleteProductController = deleteProductController;
exports.updateStockController = updateStockController;