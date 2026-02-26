const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, index: true },
  email: { type: String, required: true, unique: true, index: true },
  userType: { type: String, enum: ['admin', 'user'], default: 'user', index: true },
  password: { type: String, required: true },
  balance: { type: Number, default: 0 },
},{timestamps: true});

// hash password before saving
userSchema.pre('save', async function() {
  if (!this.isModified('password')) return;
  const bcrypt = require('bcryptjs');
  this.password = await bcrypt.hash(this.password, 10);
});

// helper to compare password
userSchema.methods.comparePassword = function(candidate) {
  const bcrypt = require('bcryptjs');
  return bcrypt.compare(candidate, this.password);
};

const userModel = mongoose.model('User', userSchema);

module.exports = userModel;