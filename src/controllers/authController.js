import User from '../models/User.js'; // Import User model to interact with the database
import asyncHandler from '../utils/asyncHandler.js'; // Import async handler to avoid try-catch blocks
import ErrorHandler from '../utils/ErrorHandler.js'; // Import custom error handler
import { generateAccessToken, generateRefreshToken } from '../utils/generateTokens.js'; // Import token generation utilities
import jwt from 'jsonwebtoken'; // Import JWT for token verification

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = asyncHandler(async (req, res, next) => {
    // Destructure name, email, and password from the request body
    const { name, email, password } = req.body;

    // Check if a user with the given email already exists in the database
    const userExists = await User.findOne({ email });

    // If user exists, throw an error
    if (userExists) {
        return next(new ErrorHandler("User already exists", 400));
    }

    // Create a new user in the database
    const user = await User.create({ name, email, password });

    // Generate Access and Refresh tokens for the new user
    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    // Set the Refresh Token as an HTTP-Only cookie (more secure than storing in localStorage)
    res.cookie('refreshToken', refreshToken, {
        httpOnly: true, // Prevents client-side JS from reading the cookie
        secure: process.env.NODE_ENV === 'production', // Only send over HTTPS in production
        sameSite: 'strict', // Protects against CSRF attacks
        maxAge: 7 * 24 * 60 * 60 * 1000 // Cookie expiration: 7 days
    });

    // Send a success response with the user data and access token
    res.status(201).json({
        success: true,
        _id: user._id,
        name: user.name,
        accessToken
    });
});

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const loginUser = asyncHandler(async (req, res, next) => {
    // Get email and password from request body
    const { email, password } = req.body;

    // Find user by email and explicitly select the password field (since it's select: false in model)
    const user = await User.findOne({ email }).select('+password');

    // Check if user exists and if the provided password matches the hashed password
    if (user && (await user.matchPassword(password))) {
        // Generate new tokens
        const accessToken = generateAccessToken(user._id);
        const refreshToken = generateRefreshToken(user._id);

        // Set the Refresh Token cookie
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        // Send response with user info and access token
        res.json({
            success: true,
            _id: user._id,
            name: user.name,
            accessToken
        });
    } else {
        // If credentials are invalid, return a 401 error
        return next(new ErrorHandler("Invalid email or password", 401));
    }
});

// @desc    Refresh Token Rotation
// @route   POST /api/auth/refresh
// @access  Public (via Cookie)
export const refreshAccessToken = asyncHandler(async (req, res, next) => {
    // Get the refresh token from the cookies
    const oldRefreshToken = req.cookies.refreshToken;

    // If no token is provided, return a 401 Unauthorized error
    if (!oldRefreshToken) {
        return next(new ErrorHandler("No refresh token provided", 401));
    }

    // Verify the existing refresh token using the secret key
    const decoded = jwt.verify(oldRefreshToken, process.env.REFRESH_TOKEN_SECRET);

    // Generate a NEW pair of tokens (Access + Refresh) - implementing Token Rotation
    const newAccessToken = generateAccessToken(decoded.id);
    const newRefreshToken = generateRefreshToken(decoded.id);

    // Update the Refresh Token cookie with the new one
    res.cookie('refreshToken', newRefreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    // Send the new access token to the client
    res.json({ success: true, accessToken: newAccessToken });
});

// @desc    Logout User
// @route   POST /api/auth/logout
// @access  Public
export const logoutUser = asyncHandler(async (req, res, next) => {
    // Clear the refresh token cookie
    res.clearCookie('refreshToken');
    // Send success message
    res.status(200).json({ success: true, message: "Logged out successfully" });
});