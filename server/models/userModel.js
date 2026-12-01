const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },

    role: {
        type: String,
        enum: ["ADMIN", "WHOLESELLER", "CUSTOMER"]
    },

    status: {
        type: String,
        enum: ["PENDING", "ACTIVE", "REJECTED"],
        default: "ACTIVE"
    },

    phone: String,
    address: String,
    businessName: String
},{timestamps:true});

const userModel = new mongoose.model('user',userSchema);

module.exports = userModel;