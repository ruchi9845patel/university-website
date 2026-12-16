
import express from "express";
import Student from "../models/Student.js";
import bcrypt from "bcryptjs";

const router = express.Router();

router.post("/register", async (req, res) => {
    try {
        const { name, email, phone, password, confirmPassword } = req.body;

        // Check empty fields
        if (!name || !email || !phone || !password || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Please fill all the fields"
            });
        }

        // Check password match
        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Passwords do not match"
            });
        }

        // Check existing email
        const existingUser = await Student.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "You are already registered. Please sign in."
            });
        }

        // Hash password
        const hashPassword = await bcrypt.hash(password, 10);

        // Create student
        const newStudent = new Student({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            phone,
            password: hashPassword
        });

        await newStudent.save();

        return res.status(201).json({
            success: true,
            message: "Registered successfully!"
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "You are already registered. Please sign in."
            });
        }

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong. Please try again."
        });
    }
});


// login api



// LOGIN API

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check empty fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please enter email and password"
            });
        }

        // Find student by email
        const existingUser = await Student.findOne({
            email: email.trim().toLowerCase()
        });

        if (!existingUser) {
            return res.status(404).json({
                success: false,
                message: "User not registered. Please sign up."
            });
        }

        // Compare password with hashed password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            existingUser.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Login successful
        return res.status(200).json({
            success: true,
            message: "Login successful!"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
});


export default router;
