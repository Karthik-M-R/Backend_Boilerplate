// Custom ErrorHandler class extending the built-in Error class
// This allows us to throw errors with a specific status code and message
class ErrorHandler extends Error {
    constructor(message, statusCode) {
        super(message); // Call the parent constructor (Error) with the message
        this.statusCode = statusCode; // Add a statusCode property to the error

        // Capture the stack trace (where the error happened)
        // This helps in debugging by showing exactly where the error occurred
        Error.captureStackTrace(this, this.constructor);
    }
}

export default ErrorHandler; // Export to use in controllers/middleware