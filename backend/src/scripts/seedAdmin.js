import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import connectDB from "../config/db.js";
import dotenv from "dotenv";
dotenv.config();

import User from "../models/User.js";

const seedAdmin = async () => {
  try {
    await connectDB();
    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error("Admin environment variables are missing");
    }
    const email = ADMIN_EMAIL.trim().toLowerCase();

    const existingAdmin = await User.findOne({
      email,
    });

    if (existingAdmin) {
      console.log("Admin already exists");
      return;
    }

    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);

    await User.create({
      fullName: ADMIN_NAME.trim(),
      email,
      password: hashedPassword,
      role: "Admin",
    });
    console.log("Admin account created successfully");
  } catch (error) {
    console.error("Admin seeding error:", error.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
  }
};

seedAdmin();
