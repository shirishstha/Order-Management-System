//external module
const express = require('express');

//local module
const { customerRegisterController, wholesalerRegisterController, loginController } = require('../controllers/authController');

const authrouter = express.Router();

authrouter.post('/register/customer', customerRegisterController);
authrouter.post('/register/wholesaler', wholesalerRegisterController);
authrouter.post('/login',loginController);

module.exports =authrouter;