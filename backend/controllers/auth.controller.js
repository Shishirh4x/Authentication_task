import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UserModel } from "../models/user.model.js";
import { sendEmail } from "../services/mail.service.js";


export const registerController = async (req, res) => {
    console.log("postmandata", req.body)
  try {
    let { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    let hashPass = await bcrypt.hash(password, 10);

    let newUser = await UserModel.create({
      name,
      email,
      password: hashPass,
      isVerified: false,
    });

    const verificationToken = jwt.sign(
      {userid: newUser._id},
      process.env.JWT_RAW_KEY,
      {expiresIn : "1h"},
    )

    let verificationLink = `http://localhost:5173/verify/${verificationToken}`;
    
    await sendEmail({
      email,
      subject:"Email Verification",
      html:`<h1>Welcome ${name}</h1><p>Click <a href="${verificationLink}">here</a> to verify your email.</p>`
  });

    return res.status(201).json({
      message: "User registered. Please verify your email.",
      user: newUser
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error", error:error.message });
  }
};

export const verifyEmailController = async (req, res) => {
   try {
    const { token } = req.params

    const decoded = jwt.verify(token, process.env.JWT_RAW_KEY);

    const user = await UserModel.findOne(
      decoded.userId,
    );

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired verification token",
      });
    }

    if (user.isVerified) {
      return res.status(200).json({
        success: true,
        message: "Email already verified",
      });
    }
    user.isVerified = true;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Email verified successfully! You can now login.",
      redirectUrl: "/login",
    });
  } catch (error) {
    console.error("Email verify error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const loginController = async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    let user = await UserModel.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    
    let comparePass = await bcrypt.compare(password, user.password);
    if (!comparePass) return res.status(403).json({ message: "Invalid credentials" });

    
    if (!user.isVerified) {
      return res.status(401).json({ message: "Please verify your email first" });
    }

    let token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, { expiresIn: "1h" });

    return res.status(200).json({
      message: "Login successful",
      token 
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error", error });
  }
};

// 4. PROTECTED PROFILE: Show details of logged-in user
export const profileController = async (req, res) => {
  try {
    // req.user is populated by your authMiddleware
    return res.status(200).json({
      name: req.user.name,
      email: req.user.email,
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

// 5. LOGOUT
export const logoutController = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};