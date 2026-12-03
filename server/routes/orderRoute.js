//external module
const express = require('express');

//local module
const { createOrder, getOrders, getSingleOrder, updateOrderStatus } = require('../controllers/orderController');
const authMiddleware = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');

const orderrouter = express.Router();

orderrouter.post("/", authMiddleware, authorizeRoles("CUSTOMER"), createOrder);
orderrouter.get("/", authMiddleware, getOrders);
orderrouter.get("/:id",authMiddleware,getSingleOrder);
orderrouter.patch("/:id/status",authMiddleware,authorizeRoles("CUSTOMER","WHOLESALER"),updateOrderStatus);



module.exports = orderrouter;