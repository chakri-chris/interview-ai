const User = require('../models/userModel.js');
const bycrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const BlackListToken = require('../models/BlackListModel.js');

const userController = {
    register: async (req, res) => {

        try {
            const { username, email, password } = req.body;
            console.log("user data: ", req.body);
            if (!username || !email || !password) {
                return res.status(400).json({ message: "Please fill all the required fields" })
            }
            const existing = await User.findOne({
                $or: [{ email: email }, { username: username }]
            });
            if (existing) {
                return res.status(400).json({ message: "User already exists" })
            }
            const hash = await bycrypt.hash(password, 10);
            const user = await User.create({
                username,
                email,
                password: hash
            })
            const token = jwt.sign({
                id: user._id,
                username: username
            }, process.env.JWT_SECRET, {
                expiresIn: "1d"
            });
            res.cookie('jwt', token);
            res.status(201).json({
                message: "User registered successfully",
                user: {
                    id: user._id,
                    username: username,
                    email: email
                }, token: token
            })
        } catch (error) {
            console.log("Error in registration: ", error);
            return res.status(500).json({
                message: "Internal server error"
            });
        }

    },
    login: async (req, res) => {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                message: "Please fill all the required fields"
            })
        }
        const user = await User.findOne({ email: email });
        if (!user) {
            return res.status(400).json({
                message: "User not found"
            })
        }
        const isMatch = await bycrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid credentials"
            })
        }
        const token = jwt.sign({
            id: user._id,
            username: user.username
        }, process.env.JWT_SECRET, {
            expiresIn: "1d"
        });
        res.cookie('jwt', token);
        console.log("User logged in: ", user);
        res.status(200).json({
            message: "User logged in successfully",
            user: {
                _id: user._id,
                username: user.username,
                email: user.email
            },
            token
        })
    },
    logout: async (req, res) => {
        try {
            const token = req.cookies.jwt;
            if (token) {
                await BlackListToken.create({
                    token: token
                })
            }
            res.clearCookie('jwt');
            return res.status(200).json({
                message: "User logged out successfully"
            })
        } catch (error) {
            console.log("Error in logout: ", error);
            return res.status(500).json({
                message: "Internal server error"
            })
        }
    },
    getMe: async (req, res) => {
        try {
            const user = req.user.id;
            console.log("user: ", user);
            const me = await User.findById(user).select('-password');
            if (!me) {
                return res.status(404).json({
                    message: "User not found"
                })
            }
            return res.status(200).json({
                message: "User found",
                user: me
            })
        } catch (error) {
            console.log("Error in getting user: ", error);
            return res.status(500).json({
                message: "Internal server error"
            })
        }
    }
}

module.exports = userController;
