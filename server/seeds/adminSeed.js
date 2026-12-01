const dotenv= require('dotenv');
const bcrypt = require("bcrypt");
const mongoose = require( "mongoose");

const userModel = require( "../models/userModel.js");
const connectDB = require ("../utils/db.js")
dotenv.config();


const seedAdmin = async () => {
    try {
        await connectDB();

        const email = process.env.ADMIN_EMAIL;

        // Check if Admin already exists
        const existingAdmin = await userModel.findOne({ email });

        if (existingAdmin) {
            if (existingAdmin.role !== "ADMIN") {
                throw new Error("Email already belongs to a non-admin user");
            }

            console.log("Admin already exists");
            return;
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(
            process.env.ADMIN_PASSWORD,
            12
        );

        // Create Admin
        await userModel.create({
            name: process.env.ADMIN_NAME,
            email,
            password: hashedPassword,
            role: "ADMIN",
            status: "ACTIVE"
        });

        console.log("Admin created successfully");

    } catch (error) {
        console.error("Admin seeding failed:", error.message);
        return
    } finally {
        await mongoose.disconnect();
    }
};

seedAdmin();
