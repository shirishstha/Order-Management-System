//external module
const express = require('express');

//local module
const { customerRegisterController, wholesellerRegisterController, loginController } = require('../controllers/authController');

const authrouter = express.Router();

authrouter.post('/register/customer', customerRegisterController);
authrouter.post('/register/wholeseller', wholesellerRegisterController);
authrouter.post('/login',loginController);

module.exports =authrouter;