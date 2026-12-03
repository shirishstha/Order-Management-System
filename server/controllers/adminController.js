const User = require("../models/userModel");

const getPendingWholesalers = async (req, res) => {
    try {
        const wholesalers = await User.find({
            role: "WHOLESALER",
            status: "PENDING"
        }).select("-password").sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            wholesalers
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateWholesalerStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!id || !status) {
            return res.status(400).json({
                message: "Id and Status must be given"
            })
        }

        if (!["ACTIVE", "REJECTED"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid wholesaler status"
            });
        }

        // Only pending wholesalers can be approved or rejected
        const updatedWholesaler = await User.findOneAndUpdate(
            {
                _id: id,
                role: "WHOLESALER",
                status: "PENDING"
            },
            {
                $set: { status }
            },
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updatedWholesaler) {
            return res.status(404).json({
                success: false,
                message: "Wholesaler not found or already processed"
            });
        }

        return res.status(200).json({
            success: true,
            message: `Wholesaler ${status === "ACTIVE" ? "approved" : "rejected"} successfully`,
            wholesaler: updatedWholesaler
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getAllCustomers = async (req, res) => {
    try {
        const customers = await User.find({
            role: "CUSTOMER"
        })
            .select("-password")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            customers
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateCustomerStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!id || !status) {
            return res.status(400).json({
                message: "Id and Status must be given"
            })
        }

        if (!["ACTIVE", "BLOCKED"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer status"
            });
        }

        const updatedCustomer = await User.findOneAndUpdate(
            {
                _id: id,
                role: "CUSTOMER"
            },
            {
                $set: { status }
            },
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updatedCustomer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: `Customer ${status === "BLOCKED" ? "blocked" : "activated"} successfully`,
            customer: updatedCustomer
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


exports.getPendingWholesalers = getPendingWholesalers;
exports.updateWholesalerStatus = updateWholesalerStatus;

exports.getAllCustomers = getAllCustomers;
exports.updateCustomerStatus = updateCustomerStatus;