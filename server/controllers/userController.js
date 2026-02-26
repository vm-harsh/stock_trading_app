const userModel = require('../models/userModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Portfolio = require('../models/portfolioModel');
const asyncHandler = require('express-async-handler');

const registerUser = asyncHandler(async (req, res) => {
  const { username, email, password, userType } = req.body;
  if (!username || !email || !password) {
    res.status(400);
    throw new Error('Please provide all required fields');
  }

  const existingUser = await userModel.findOne({ $or: [{ email }, { username }] });
  if (existingUser) {
    res.status(400);
    throw new Error('User with this email or username already exists');
  }

  const newUser = await userModel.create({
    username,
    email,
    password,
    userType: userType || 'user',
    balance: 0
  });

  const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.cookie('token', token, { httpOnly: true });
  res.status(201).json({ message: 'User registered successfully' });
});


const loginUser = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
  if ((!username && !email) || !password) {
    res.status(400);
    throw new Error('Please provide email/username and password');
  }

  const user = await userModel.findOne({ $or: [{ email }, { username }] });
  if (!user) {
    res.status(400);
    throw new Error('Invalid credentials');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    res.status(400);
    throw new Error('Invalid credentials');
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.cookie('token', token, { httpOnly: true });
  res.status(200).json({ token });
});



// dashboard returns profile and associated portfolios
const getDashboard = asyncHandler(async (req, res) => {
  const user = await userModel.findById(req.user._id).select('-password');
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  const portfolios = await Portfolio.find({ userId: user._id });
  res.status(200).json({ user, portfolios });
});

const logoutUser = (req, res) => {
  res.clearCookie('token');
  res.status(200).json({ message: 'Logged out' });
};

// profile
const getProfile = asyncHandler(async (req, res) => {
  const user = await userModel.findById(req.user._id).select('-password');
  res.status(200).json(user);
});

// admin: list all users
const getAllUsers = asyncHandler(async (req, res) => {
  const users = await userModel.find().select('-password');
  res.status(200).json(users);
});

module.exports = { registerUser, loginUser, getDashboard, logoutUser, getProfile, getAllUsers };
