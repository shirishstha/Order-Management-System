const userModel = require ("../models/userModel");

const {hashPassword} = require('../utils/authHelper');
const customerRegisterController = async (req, res) => {
    const errors = [];
    try {
        const { name, email, password, phone,address="Nepal" } = req.body;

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
        const user = await new userModel({ name, email, password: hashedPassword, address, role: "CUSTOMER", status:"ACTIVE" }).save();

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

const wholesellerRegisterController = async (req, res) => {
    const errors = [];
    try {
        const { name, email, password, phone, address = "Nepal", businessName=name+'\'s Business' } = req.body;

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
        const user = await new userModel({ name, email, password: hashedPassword, address, businessName, role: "WHOLESELLER", status: "PENDING" }).save();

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


exports.customerRegisterController = customerRegisterController;
exports.wholesellerRegisterController = wholesellerRegisterController;