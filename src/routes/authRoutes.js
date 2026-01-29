import express from 'express'; // Import Express
// Import controller functions
import {
    registerUser,
    loginUser,
    refreshAccessToken,
    logoutUser
} from '../controllers/authController.js';

const router = express.Router(); // Create a new router object

// Define routes and map them to controller functions

// POST /api/auth/register -> calls registerUser function
router.post('/register', registerUser);

// POST /api/auth/login -> calls loginUser function
router.post('/login', loginUser);

// POST /api/auth/refresh -> calls refreshAccessToken function (for token rotation)
router.post('/refresh', refreshAccessToken);

// POST /api/auth/logout -> calls logoutUser function
router.post('/logout', logoutUser);

export default router; // Export the router to be used in server.js