import mongoose from 'mongoose'; // Import Mongoose to interact with MongoDB

// Function to connect to the MongoDB database
const connectDB = async () => {
    try {
        // Attempt to connect using the URI from environment variables
        // await pauses execution until the connection is established
        const conn = await mongoose.connect(process.env.MONGO_URI);

        // Log the host name upon successful connection
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        // Log any connection errors
        console.error(`❌ Database Connection Error: ${error.message}`);
        // Exit the process with failure code (1)
        process.exit(1);
    }
};

export default connectDB; // Export the function for use in server.js