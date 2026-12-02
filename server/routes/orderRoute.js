//external module
const express = require('express');

//local module
const createOrder = require('../controllers/orderController');
const authMiddleware = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');

const orderrouter = express.Router();

orderrouter.post("/", authMiddleware, authorizeRoles("CUSTOMER"), createOrder);



module.exports = orderrouter;