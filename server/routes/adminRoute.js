//external module
const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');
const { getPendingWholesalers, updateWholesalerStatus } = require('../controllers/adminController');

//local module


const adminrouter = express.Router();

//to secure every routes on this router
adminrouter.use(authMiddleware,authorizeRoles("ADMIN"));
adminrouter.get('/wholesaler/pending',getPendingWholesalers);
adminrouter.patch('/wholesaler/:id/updatestatus',updateWholesalerStatus);



module.exports =adminrouter;