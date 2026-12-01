//external module
const express = require('express');

//local module
const {registerController} = require('../controllers/authController');

const authrouter = express.Router();

authrouter.post('/register', registerController);