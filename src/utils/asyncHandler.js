// Higher-order function to handle asynchronous errors automatically
// It replaces try-catch blocks in async controller functions
// params: fn (the asynchronous function to wrap)
const asyncHandler = (fn) => (req, res, next) => {
    // Execute the function
    // If it resolves, good.
    // If it rejects (throws error), catch it and pass it to 'next' (Error Middleware)
    Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler; // Export to wrap controller functions
/**
 * function asyncHandler(fn) {
    // This is the "Pre-loaded" function Express will actually use
    return function(req, res, next) {
        
        // This is where we EXECUTE your logic (fn) 
        // and wrap it in a Promise to catch errors
        Promise
          .resolve(fn(req, res, next)) 
          .catch(next);
    };
}
 */