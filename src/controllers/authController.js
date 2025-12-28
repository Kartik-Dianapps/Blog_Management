const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const User = require("../models/User.model");
const config = require("../config/config");
const Session = require("../models/Token.model");
const cloudinary = require("../config/cloudinary");
const fs = require("fs");
const AppError = require("../utils/AppError");


// ================= REGISTER =================
const register = async (req, res, next) => {
    try {
        const { username, email, password, fullName, role } = req.body;

        const existing = await User.findOne({ email });
        if (existing) return next(new AppError("Email already exists", 400));

        const hashed = await bcrypt.hash(password, config.auth.bcryptSalt);

        const user = await User.create({
            username,
            email,
            password: hashed,
            fullName,
            role: role ? role : "user",
        });

        return res.status(201).json({
            data: {
                fullName: user.fullName,
                username: user.username,
                email: user.email,
                role: user.role,
            },
            message: "User created successfully",
        });
    } catch (error) {
        next(error);
    }
};


// ================= LOGIN =================
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // email check
        const user = await User.findOne({ email });
        if (!user) return next(new AppError("Invalid Email...", 400));

        const checkPassword = await bcrypt.compare(password, user.password);
        if (!checkPassword) return next(new AppError("Invalid password...", 400));

        const token = jwt.sign(
            { userId: user._id, role: user.role, email: user.email },
            config.auth.jwtSecret,
            { expiresIn: "1d" }
        );

        const tokenExpiry = new Date(Date.now() + 1 * 24 * 60 * 60 * 1000);

        const session = await Session.findOne({ userId: user._id });

        if (session) await Session.deleteOne({ userId: user._id });

        await Session.create({
            token,
            tokenExpiry,
            userId: user._id,
        });

        user.lastLogin = new Date();
        await user.save();

        return res.status(200).json({
            data: { email: user.email, token },
            message: "User logged in successfully...",
        });
    } catch (error) {
        next(error);
    }
};


// ================= LOGOUT =================
const logout = async (req, res, next) => {
    try {
        const id = req.user.userId;

        const session = await Session.findOne({ userId: id });
        if (!session) return next(new AppError("User already logged out", 400));

        await Session.deleteOne({ userId: id });

        return res.status(200).json({
            message: "User logged out successfully...",
        });
    } catch (error) {
        next(error);
    }
};


// ================= ME =================
const me = async (req, res, next) => {
    try {
        const id = req.user.userId;

        const user = await User.findById(id);
        if (!user) return next(new AppError("User not found", 404));

        return res.status(200).json({
            data: {
                username: user.username,
                fullName: user.fullName,
                email: user.email,
                role: user.role,
                bio: user.bio,
                avatar: user.avatar,
            },
            message: "User profile fetched successfully...",
        });
    } catch (error) {
        next(error);
    }
};


// ================= UPDATE PROFILE =================
const updateProfile = async (req, res, next) => {
    try {
        const id = req.user.userId;
        const { fullName, username, email, bio } = req.body;

        const user = await User.findById(id);
        if (!user) return next(new AppError("User not found", 404));

        user.fullName = fullName || user.fullName;
        user.username = username || user.username;

        if (req.file) {
            const cloudImg = await cloudinary.uploader.upload(req.file.path, {
                folder: "uploads",
            });

            user.avatar = cloudImg.secure_url;

            fs.unlinkSync(req.file.path);
        }

        user.email = email || user.email;
        user.bio = bio || user.bio;

        await user.save();

        return res.status(200).json({
            data: {
                username: user.username,
                fullName: user.fullName,
                email: user.email,
                role: user.role,
                bio: user.bio,
                avatar: user.avatar,
            },
            message: "User profile updated successfully...",
        });
    } catch (error) {
        next(error);
    }
};


module.exports = {
    register,
    login,
    logout,
    me,
    updateProfile,
};
