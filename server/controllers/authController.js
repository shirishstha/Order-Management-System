//external module

const JWT = require('jsonwebtoken');

//local module
const userModel = require("../models/userModel");
const { comparePassword } = require("../utils/authHelper");
const { hashPassword } = require('../utils/authHelper');

const customerRegisterController = async (req, res) => {
    const errors = [];
    try {
        const { name, email, password, phone, address = "Nepal" } = req.body;

        if (!name || !email || !password) {
            errors.push("All fields are mandatory");
        }

        //email validation: basic email validation
        const emailRegex = /^[a-z0-9._]+@[a-z]+\.[a-z]{2,}$/;
        if (!emailRegex.test(email)) {
            errors.push("Invalid email format");
        }

        //password validation: should contain 1 number and special symbol with at least 6 characters
        const passwordRegex = /^(?=.*[0-9])(?=.*[@#$%&*?]).{6,}$/;
        if (!passwordRegex.test(password)) {
            errors.push("Invalid password format , should contain 1 number and special symbol with at least 6 characters");
        }

        // Phone validation: must be 10 digits starting with 9
        const phoneRegex = /^9[0-9]{9}$/;
        if (phone && !phoneRegex.test(phone)) {
            errors.push("Phone number must be a 10-digit number starting with 9");
        }

        if (errors.length > 0) {
            return res.send({
                message: "validation failed",
                success: false,
                errors
            })
        }

        //check already registered 
        const existingUser = await userModel.findOne({ email })
        if (existingUser) {
            return res.status(200).send({
                success: false,
                message: "Already registered"
            })
        }

        //hashing the password
        const hashedPassword = await hashPassword(password);

        //saving the info
        const user = await new userModel({ name, email, password: hashedPassword, address, role: "CUSTOMER", status: "ACTIVE" }).save();

        res.status(200).send({
            success: true,
            message: "Account registered successfully",
            user
        })

    } catch (error) {
        console.log(error);
        return res.send({
            success: false,
            message: "Error in registration",
            error
        })
    }
}

const wholesalerRegisterController = async (req, res) => {
    const errors = [];
    try {
        const { name, email, password, phone, address = "Nepal", businessName = name + '\'s Business' } = req.body;

        if (!name || !email || !password) {
            errors.push("All fields are mandatory");
        }

        //email validation: basic email validation
        const emailRegex = /^[a-z0-9._]+@[a-z]+\.[a-z]{2,}$/;
        if (!emailRegex.test(email)) {
            errors.push("Invalid email format");
        }

        //password validation: should contain 1 number and special symbol with at least 6 characters
        const passwordRegex = /^(?=.*[0-9])(?=.*[@#$%&*?]).{6,}$/;
        if (!passwordRegex.test(password)) {
            errors.push("Invalid password format , should contain 1 number and special symbol with at least 6 characters");
        }

        // Phone validation: must be 10 digits starting with 9
        const phoneRegex = /^9[0-9]{9}$/;
        if (phone && !phoneRegex.test(phone)) {
            errors.push("Phone number must be a 10-digit number starting with 9");
        }

        if (errors.length > 0) {
            return res.send({
                message: "validation failed",
                success: false,
                errors
            })
        }

        //check already registered 
        const existingUser = await userModel.findOne({ email })
        if (existingUser) {
            return res.status(200).send({
                success: false,
                message: "Already registered"
            })
        }

        //hashing the password
        const hashedPassword = await hashPassword(password);

        //saving the info
        const user = await new userModel({ name, email, password: hashedPassword, address, businessName, role: "WHOLESALER", status: "PENDING" }).save();

        res.status(200).send({
            success: true,
            message: "Account registered successfully",
            user
        })

    } catch (error) {
        return res.send({
            success: false,
            message: "Error in registration",
            error
        })
    }
}

const loginController = async (req, res) => {
    try {
        const { email, password } = req.body;
        //if email and password is empty
        if (!email || !password) {
            return res.send({
                message: "Email and password is mandatory"
            })
        }

        //if user doesnot exists
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.send({
                success: false,
                message: "Email not registered"
            })
        }

        //if password doesnot match
        const passMatched = await comparePassword(password, user.password);
        if (!passMatched) {
            return res.send({
                success: false,
                message: "Email and password doesnot matched."
            })
        }

        //intializing JWT

        const token = JWT.sign(
            {
                _id: user.id,
            },
            process.env.JWT_KEY,
            {
                expiresIn: "3d"
            }
        );

        // Store token in HTTP-only cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 3 * 24 * 60 * 60 * 1000
        });

        res.status(200).send({
            success: true,
            message: "User login sucess",
            user: {
                email: user.email,
                name: user.name,
                address: user.address,
                role: user.role,
                phone: user.phone,
                status: user.status,
                _id: user._id
            },
        })


    } catch (error) {
        console.log("login error : ", error);
        return res.status(400).send({
            success: false,
            message: "Cannot perform login operation",
            error
        })
    }
}

const getCurrentUser = async (req, res) => {
    try {
        const user = await userModel.findById(req.user.id)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch user"
        });
    }
};

const logoutController = (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax"
    });

    return res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
};

exports.customerRegisterController = customerRegisterController;
exports.wholesalerRegisterController = wholesalerRegisterController;
exports.loginController = loginController;
exports.getCurrentUser = getCurrentUser;
exports.logoutController = logoutController;