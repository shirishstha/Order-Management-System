//external module
const express = require('express');

//local module
const { customerRegisterController, wholesalerRegisterController, loginController, getCurrentUser, logoutController } = require('../controllers/authController');
const authMiddleware = require('../middlewares/authMiddleware');

const authrouter = express.Router();

authrouter.post('/register/customer', customerRegisterController);
authrouter.post('/register/wholesaler', wholesalerRegisterController);
authrouter.post('/login', loginController);
authrouter.get("/me", authMiddleware, getCurrentUser);
authrouter.post("/logout", logoutController);

module.exports = authrouter;