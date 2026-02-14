const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendOtp = require("../utils/sendOtp");

const generateOtp = () =>
  Math.floor(100000 + Math.random() * 900000).toString();



exports.register = async (req, res) => {
  try {
    const { email, username, password } = req.body;

    const exists = await User.findOne({
      $or: [{ email }, { username }]
    });

    if (exists)
      return res.status(400).send("Email or username already exists");

    const hashed = await bcrypt.hash(password, 10);

    const otp = generateOtp(); 

    const user = new User({
      ...req.body,
      password: hashed,
      otp,
      otpExpiry: Date.now() + 5 * 60 * 1000
    });

    await user.save();

    await sendOtp(email, otp); 

    res.send("OTP sent to email");
  } catch (err) {
    res.status(500).send(err.message);
  }
};



exports.verify = async (req, res) => {
  const { email, otp } = req.body;

  const user = await User.findOne({ email });

  if (!user) return res.status(400).send("User not found");

  if (String(user.otp) !== String(otp))
    return res.status(400).send("Invalid OTP");

  if (user.otpExpiry < Date.now())
    return res.status(400).send("OTP expired");

  user.isVerified = true;
  user.otp = undefined;
  user.otpExpiry = undefined;

  await user.save();

  res.send("Verified successfully");
};



exports.login = async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });

  if (!user) return res.status(400).send("Invalid credentials");

  const match = await bcrypt.compare(password, user.password);

  if (!match) return res.status(400).send("Invalid credentials");

  if (!user.isVerified)
    return res.status(400).send("Verify email first");

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.json({ token });
};


exports.forgot = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });

  if (!user) return res.status(400).send("User not found");

  const otp = generateOtp();

  user.otp = otp;
  user.otpExpiry = Date.now() + 5 * 60 * 1000;

  await user.save();

  await sendOtp(email, otp);

  res.send("OTP sent");
};


// ================= RESET =================
exports.reset = async (req, res) => {
  const { email, otp, newPassword } = req.body;

  const user = await User.findOne({ email });

  if (!user) return res.status(400).send("User not found");

  if (String(user.otp) !== String(otp))
    return res.status(400).send("Invalid OTP");

  const hashed = await bcrypt.hash(newPassword, 10);

  user.password = hashed;
  user.otp = undefined;
  user.otpExpiry = undefined;

  await user.save();

  res.send("Password updated");
};
