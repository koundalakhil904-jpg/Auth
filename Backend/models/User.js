const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,

  email: { type: String, unique: true },
  username: { type: String, unique: true },

  password: String,

  isVerified: { type: Boolean, default: false },

  otp: String,
  otpExpiry: Date
});

module.exports = mongoose.model("User", userSchema);
