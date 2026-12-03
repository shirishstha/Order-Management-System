//external module
const express = require('express');

//local module
const authMiddleware = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');
const { getPendingWholesalers, updateWholesalerStatus, getAllCustomers, updateCustomerStatus } = require('../controllers/adminController');



const adminrouter = express.Router();

//to secure every routes on this router
adminrouter.use(authMiddleware, authorizeRoles("ADMIN"));

adminrouter.get('/wholesaler/pending', getPendingWholesalers);
adminrouter.patch('/wholesaler/:id/updatestatus', updateWholesalerStatus);

adminrouter.get('/customers', getAllCustomers);
adminrouter.patch('/customer/:id/updatestatus', updateCustomerStatus);




module.exports = adminrouter;