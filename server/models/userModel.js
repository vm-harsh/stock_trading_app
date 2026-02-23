const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  userType: { type: String, enum: ['admin', 'user'], default: 'user' },
  password: { type: String, required: true },
  balance: { type: Number, default: 0 },
},{timestamps: true});

const userModel = mongoose.model('User', userSchema);

module.exports = userModel;