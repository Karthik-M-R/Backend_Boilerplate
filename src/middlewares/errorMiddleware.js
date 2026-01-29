// Custom Error Middleware to handle exceptions globally
// In Express, error middleware must have 4 parameters: (err, req, res, next)
const errorMiddleware = (err, req, res, next) => {
    // Default to 500 (Internal Server Error) and "Internal Server Error" message if not provided
    err.statusCode = err.statusCode || 500;
    err.message = err.message || "Internal Server Error";

    // Send a JSON response with the error details
    // We send more details (stack trace) in 'development' mode for debugging
    // We hide details (stack trace) in 'production' for security
    res.status(err.statusCode).json({
        success: false,
        message: err.message,
        stack: process.env.NODE_ENV === "development" ? err.stack : null,
    });
};

export default errorMiddleware; // Export to be used in server.js