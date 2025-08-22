import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/User.js";
import { registerSchema, loginSchema } from "../utils/validate.js";

dotenv.config();

// --------------------
// Generate JWT
// --------------------
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// --------------------
// Register User
// --------------------
export const register = async (req, res) => {
  try {
    const parsed = registerSchema.safeParse(req.body);

    if (!parsed.success) {
      const messages = Array.isArray(parsed.error?.issues)
        ? parsed.error.issues.map((e) => e.message)
        : ["Invalid input"];
      return res.status(400).json({ errors: messages });
    }

    const { name, email, password } = parsed.data;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ errors: ["Email already registered"] });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      user: { id: user._id, name: user.name, email: user.email },
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Server error" });
  }
};

// --------------------
// Login User
// --------------------
export const login = async (req, res) => {
  try {
    const parsed = loginSchema.safeParse(req.body);

    if (!parsed.success) {
      const messages = Array.isArray(parsed.error?.issues)
        ? parsed.error.issues.map((e) => e.message)
        : ["Invalid input"];
      return res.status(400).json({ errors: messages });
    }

    const { email, password } = parsed.data;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ errors: ["Invalid credentials"] });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ errors: ["Invalid credentials"] });

    return res.status(200).json({
      user: { id: user._id, name: user.name, email: user.email },
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Server error" });
  }
};
