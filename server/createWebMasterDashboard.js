import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import connectDB from "./config/db.js";
import WebMaster from "./models/webMaster.js";

dotenv.config();

// Connect to MongoDB
connectDB();

const createWebMaster = async () => {
  try {
    // 1. Check if a WebMaster with this email already exists
    const existing = await WebMaster.findOne({ email: "webmaster@example.com" });
    if (existing) {
      console.log("⚠️ WebMaster already exists!");
      process.exit(0);
    }

    // 2. Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("superadmin123", salt);

    // 3. Create the WebMaster
    const wm = new WebMaster({
      name:     "Web Master",
      email:    "webmaster@example.com",
      password: hashedPassword,
      role:     "superadmin",
    });

    await wm.save();
    console.log("✅ WebMaster created successfully!");
    process.exit(0);
  } catch (err) {
    console.error(`❌ Error creating WebMaster: ${err.message}`);
    process.exit(1);
  }
};

createWebMaster();
