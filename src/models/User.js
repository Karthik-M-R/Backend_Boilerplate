import mongoose from 'mongoose'; // Import Mongoose to define the schema and model
import bcrypt from 'bcryptjs'; // Import bcryptjs for password hashing

// Define the User Schema
// A schema defines the structure of documents in the MongoDB collection
const userSchema = new mongoose.Schema({
    name: {
        type: String, // Data type is String
        required: [true, 'Please add a name'], // Field is mandatory, with custom error message
        trim: true // Removes whitespace from both ends of the string
    },
    email: {
        type: String,
        required: [true, 'Please add an email'],
        unique: true, // Ensures no two users have the same email
        lowercase: true, // Converts email to lowercase before saving
        match: [
            // Regular expression to validate email format
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please add a valid email'
        ]
    },
    password: {
        type: String,
        required: [true, 'Please add a password'],
        minlength: 6, // Minimum length of 6 characters
        select: false // IMPORTANT: When querying users, don't return the password field by default
    }
}, {
    timestamps: true // Automatically adds 'createdAt' and 'updatedAt' fields
});

// --- ENCRYPTION MIDDLEWARE ---
// .pre('save') runs *before* the user document is saved to the database
userSchema.pre('save', async function (next) {
    // 'this' refers to the user document being saved

    // If the password field hasn't been modified (e.g., updating user name), skip hashing
    if (!this.isModified('password')) {
        next();
    }

    // Generate a salt (random data) to prevent rainbow table attacks
    const salt = await bcrypt.genSalt(10); // 10 is the salt rounds (cost factor)

    // Hash the password using the salt
    this.password = await bcrypt.hash(this.password, salt);
});

// --- HELPER METHOD ---
// Adds a method to the user document to compare entered password with hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {
    // bcrypt.compare returns true if they match, false otherwise
    return await bcrypt.compare(enteredPassword, this.password);
};

// Create the model from the schema
// 'User' will be the name of the collection in MongoDB (converted to 'users')
const User = mongoose.model('User', userSchema);

export default User; // Export the model to use in controllers