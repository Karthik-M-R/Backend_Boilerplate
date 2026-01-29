import jwt from 'jsonwebtoken'; // Import library to work with JSON Web Tokens

// Function to generate an Access Token
// Short lifespan (15m) for security
export const generateAccessToken = (id) => {
    // jwt.sign(payload, secret, options)
    return jwt.sign({ id }, process.env.ACCESS_TOKEN_SECRET, {
        expiresIn: '15m', // Token expires in 15 minutes
    });
};

// Function to generate a Refresh Token
// Long lifespan (7d) to keep user logged in
// Used to request new Access Tokens when they expire
export const generateRefreshToken = (id) => {
    return jwt.sign({ id }, process.env.REFRESH_TOKEN_SECRET, {
        expiresIn: '7d', // Token expires in 7 days
    });
};