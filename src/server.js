import express from 'express'; // Import Express web framework to build the API
import dotenv from 'dotenv'; // Import dotenv to load environment variables from .env file
import cors from 'cors'; // Import CORS middleware for cross-origin requests
import cookieParser from 'cookie-parser'; // Import cookie-parser to read cookies from requests

// Internal Imports
import connectDB from './config/db.js'; // Import the database connection function
import authRoutes from './routes/authRoutes.js'; // Import authentication routes (login, register)
import errorMiddleware from './middlewares/errorMiddleware.js'; // Import custom error handling middleware

// 1. Configuration
// Load variables from .env file into process.env
dotenv.config();
// Connect to MongoDB database
connectDB();

// Initialize the Express application
const app = express();

// 2. Standard Middleware
app.use(express.json()); // Parses incoming JSON payloads (e.g., from POST requests) into req.body
app.use(express.urlencoded({ extended: true })); // Parses URL-encoded data (forms). Extended=true allows nested objects.
app.use(cookieParser()); // Parses cookies from the request headers so we can read them in req.cookies

// 3. CORS (Cross-Origin Resource Sharing)
// WHAT: A security feature in browsers that blocks requests from different origins.
// WHY: Browsers block frontend (port 3000) from talking to backend (port 5000) by default.
//      We need to explicitly allow our frontend to communicate with this backend.
app.use(cors({
    // origin: Who is allowed to talk to us?
    // We allow either the URL in .env OR localhost:3000 (React default)
    origin: process.env.CLIENT_URL || "http://localhost:3000",

    // credentials: true
    // This allows the browser to send cookies (like our Refresh Token) along with the request.
    // Without this, the browser will refuse to send the HttpOnly cookie.
    credentials: true
}));

// 4. Health Check Route
// Simple route to verify if the server and database are running
app.get('/status', (req, res) => {
    res.status(200).json({
        db_status: "Connected",
        server: "Running",
        timestamp: new Date().toISOString()
    });
});

// 5. API Routes
// Mount the authentication routes at the '/api/auth' path
// e.g., POST /api/auth/register, POST /api/auth/login
app.use('/api/auth', authRoutes);

// 6. Global Error Handling (MUST be after routes)
// This middleware catches all errors thrown in routes and sends a proper response
app.use(errorMiddleware);

// 7. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📡 Health Check: http://localhost:${PORT}/status`);
});