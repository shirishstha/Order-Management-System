//external module
const express = require('express');

//local module
const {createProductController, getAllProductsController, getAProductWithIdController, updateProductController, deleteProductController} = require('../controllers/productController');

const productrouter = express.Router();

productrouter.post('/',createProductController);
productrouter.get('/', getAllProductsController);
productrouter.get('/:id',getAProductWithIdController);
productrouter.put('/:id',updateProductController);
productrouter.delete('/:id',deleteProductController);


module.exports =productrouter;