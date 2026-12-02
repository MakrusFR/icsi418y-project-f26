// This file contains all the backend routes used for registration/logins

const express = require('express');
const router = express.Router();

const { getDB } = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Registration route
router.post('/register', async (req, res) => {
    try {
        const db = getDB();
        const users = db.collection('users');

        const { name, email, password, role } = req.body;

        if(!name || !email || !password || !role) {
            return res.status(400).json({
                message: "All fields required"
            });
        }

        if(!['student', 'employer'].includes(role)) {
            return res.status(400).json({
                message: "Invalid account role"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Invalid email address"
            });
        }

        if(password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters long"
            });
        }

        const existingUser = await users.findOne({
            email: normalizedEmail
        });

        if(existingUser) {
            return res.status(409).json({
                message: "Account with this email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const newUser = {
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role: role,
            createdAt: new Date()
        };

        const result = await users.insertOne(newUser);

        return res.status(201).json({
            message: "Account successfully created",
            userId: result.insertedId,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role
        });
    } catch (error) {
        console.error("Registration error: ", error);
        return res.status(500).json({
            message: "Server error"
        });
    }
});



router.post('/login', async (req, res) => {
    try {
        const db = getDB();
        const users = db.collection("users");

        const { email, password } = req.body;

        if(!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = await users.findOne({
            email: normalizedEmail
        });

        if(!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if(!passwordMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                userId: user._id.toString(),
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '2h'
            }
        );

        return res.status(200).json({
            message: "Login success",
            token: token,
            user: {
                userId: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
        

    } catch (error) {
        return res.status(500).json({
            message: "Server error"
        });
    }
});

module.exports = router;