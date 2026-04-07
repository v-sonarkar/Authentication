import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import usermodel from "../models/userModels.js";
import transporter from "../config/nodemailer.js";
import { sendEmail } from "../utils/emailService.js";

dotenv.config();

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const existingUser = await usermodel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new usermodel({
      name,
      email,
      password: hashedPassword,
    });

    await user.save();

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "7d" }
    );

    let emailSent = false;
    const mailOptions = {
      from: process.env.SENDER_EMAIL || process.env.SMTP_USER,
      to: user.email,
      subject: "Welcome to Our Service",
      text: `Hello ${user.name},

Thank you for registering at our service!

Best regards,
Team`,
    };
    console.log("Sending welcome email to:", user.email, "from:", mailOptions.from);
    const emailResult = await sendEmail(mailOptions);
    if (emailResult.success) {
      emailSent = true;
      console.log("Welcome email sent successfully to:", user.email);
    } else {
      console.error("Welcome email failed:", emailResult.error.message, "Code:", emailResult.error.code, "Email:", user.email);
    }

    res
      .cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .status(201)
      .json({
        message: "User registered successfully",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
        emailSent,
      });
  } catch (error) {
    console.error("Error in registration:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  try {
    const user = await usermodel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "7d" }
    );
    res
      .cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .status(200)
      .json({
        message: "User logged in successfully",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      });
  } catch (error) {
    console.error("Error in login:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const logout = (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });
    res.status(200).json({ message: "User logged out successfully" });
  } catch (error) {
    console.error("Error in logout:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const sendVerifyOtp = async (req, res) => {
  // Implementation for sending verification OTP

  try {
    const { userId } = req.body;
    const user = await usermodel.findById(userId);
    if (user.isAccountVerified) {
      return res.status(400).json({ message: "Account already verified" });
    }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpireAt = Date.now() + 10 * 60 * 1000; // 10 minutes from now
    user.verifyOtp = otp;
    user.verifyOtpexpireat = otpExpireAt;
    await user.save();
    const mailOptions = {
      from: process.env.SENDER_EMAIL || process.env.SMTP_USER,
      to: user.email,
      subject: "Your Verification OTP",
      text: `Hello ${user.name},

Your verification OTP is: ${otp}
It will expire in 10 minutes.

Best regards,
Team`,
    };
    console.log('Sending verification OTP to:', user.email, 'OTP:', otp);
    const emailResult = await sendEmail(mailOptions);
    if (emailResult.success) {
      console.log('Verification OTP sent successfully to:', user.email);
      res.status(200).json({ message: "Verification OTP sent to email" });
    } else {
      console.error("Verification OTP failed:", emailResult.error.message, "Code:", emailResult.error.code, "Email:", user.email);
      res.status(500).json({ message: "Failed to send verification email, but OTP has been generated" });
    }
  } catch (error) {
    console.error("Error in sending verify OTP:", {
      userId: req.body.userId,
      message: error.message,
      code: error.code,
    });
    res.status(500).json({ message: "Server error" });
  }
};

export const verifyAccount = async (req, res) => {
  // Implementation for verifying account with OTP
  try {
    const { userId, otp } = req.body;
    const user = await usermodel.findById(userId);
    if (user.isAccountVerified) {
      return res.status(400).json({ message: "Account already verified" });
    }
    if (user.verifyOtp === "" || !user.verifyOtp) {
      return res
        .status(400)
        .json({ message: "No OTP found. Please request a new one." });
    }

    if (Date.now() > user.verifyOtpexpireat) {
      return res.status(400).json({ message: "OTP has expired" });
    }

    if (user.verifyOtp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    user.isAccountVerified = true;
    user.verifyOtp = "";
    user.verifyOtpexpireat = 0;
    await user.save();
    res.status(200).json({ message: "Account verified successfully" });
  } catch (error) {
    console.error("Error in verifying account:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const isAuthenticated = (req, res) => {
  try {
    const { userId } = req.body;
    res.status(200).json({ authenticated: true, userId });
  } catch (error) {
    console.error("Error in isAuthenticated:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const sendResetOtp = async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }
  try {
    const user = await usermodel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpireAt = Date.now() + 10 * 60 * 1000; // 10 minutes from now
    user.resetOtp = otp;
    user.resetOtpexpireat = otpExpireAt;
    await user.save();
    const mailOptions = {
      from: process.env.SENDER_EMAIL || process.env.SMTP_USER,
      to: user.email,
      subject: "Your Password Reset OTP",
      text: `Hello ${user.name},

Your password reset OTP is: ${otp}
It will expire in 10 minutes.

Best regards,
Team`,
    };
    console.log('Sending reset OTP to:', user.email, 'OTP:', otp);
    const emailResult = await sendEmail(mailOptions);
    if (emailResult.success) {
      console.log('Reset OTP sent successfully to:', user.email);
      res.status(200).json({ message: "Password reset OTP sent to email" });
    } else {
      console.error("Reset OTP failed:", emailResult.error.message, "Code:", emailResult.error.code, "Email:", user.email);
      res.status(500).json({ message: "Failed to send reset email, but OTP has been generated" });
    }
  } catch (error) {
    console.error("Error in sending reset OTP:", {
      email: req.body.email,
      message: error.message,
      code: error.code,
    });
    res.status(500).json({ message: "Server error" });
  }
};

export const resetPassword = async (req, res) => {
  const { email, otp, newPassword } = req.body;
  if (!email || !otp || !newPassword) {
    return res.status(400).json({ message: "All fields are required" });
  }
  try {
    const user = await usermodel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    if (user.resetOtp === "" || !user.resetOtp) {
      return res
        .status(400)
        .json({ message: "No OTP found. Please request a new one." });
    }
    if (Date.now() > user.resetOtpexpireat) {
      return res.status(400).json({ message: "OTP has expired" });
    }
    if (user.resetOtp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.resetOtp = "";
    user.resetOtpexpireat = 0;
    await user.save();
    res.status(200).json({ message: "Password reset successfully" });
  } catch (error) {
    console.error("Error in resetting password:", error);
    res.status(500).json({ message: "Server error" });
  }
};


