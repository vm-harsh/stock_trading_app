const express = require('express');
const userController = require('../controllers/userController');
const Router = express.Router();

Router.post('/register', userController.registerUser); 
Router.post('/login', userController.loginUser);
Router.post('/logout', userController.logoutUser);

// get user dashboard (requires auth)
const authMiddleware = require('../middlewares/authMiddleware');
const adminMiddleware = require('../middlewares/adminMiddleware');
Router.get('/dashboard', authMiddleware, userController.getDashboard);

// profile and admin endpoints
Router.get('/profile', authMiddleware, userController.getProfile);
Router.get('/all', authMiddleware, adminMiddleware, userController.getAllUsers);


module.exports = Router;