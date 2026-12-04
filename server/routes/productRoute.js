//external module
const express = require('express');

//local module
const { createProductController, getAllProductsController, getAProductWithIdController, updateProductController, deleteProductController, updateStockController } = require('../controllers/productController');
const authMiddleware = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');

const productrouter = express.Router();

productrouter.post('/', authMiddleware, authorizeRoles("WHOLESALER"), createProductController);
productrouter.get('/', authMiddleware, getAllProductsController);
productrouter.get('/:id', authMiddleware, getAProductWithIdController);
productrouter.put('/:id', authMiddleware, authorizeRoles("WHOLESALER"), updateProductController);
productrouter.delete('/:id', authMiddleware, authorizeRoles("ADMIN", "WHOLESALER"), deleteProductController);
productrouter.patch('/:id/stock', authMiddleware, authorizeRoles("WHOLESALER"), updateStockController);


module.exports = productrouter;