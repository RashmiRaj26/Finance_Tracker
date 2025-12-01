const UserModel = require('../models/userModel');

// Login Controller
const loginController = async (req, res) => {
    console.log("Received login request with body:", req.body);
    try {
        const { email, password } = req.body;
        console.log("Looking for user with email:", email);

        const user = await UserModel.findOne({ email, password });
        console.log("User found:", user);

        if (!user) {
            console.log("User not found");
            return res.status(404).json({ success: false, message: "User not found" });
        }

        return res.status(200).json({ success: true, user });
    } catch (err) {
        console.error("Error during login:", err); // Print error details for debugging
        return res.status(500).json({
            success: false,
            message: "Internal Error",
        });
    }
};

// Register Controller
const registerController = async (req, res) => {
    console.log("Received registration request with body:", req.body); // Log incoming request data
    try {
        const { email, username, password } = req.body;
        console.log("Attempting to create user with email:", email);

        // Check if user already exists
        const existingUser = await UserModel.findOne({ email });
        if (existingUser) {
            console.log("User with this email already exists:", email);
            return res.status(400).json({ success: false, message: "Email already in use" });
        }

        const newUser = new UserModel(req.body);
        console.log("Saving new user:", newUser);

        await newUser.save();
        console.log("New user saved successfully:", newUser);

        res.status(200).json({
            success: true,
            newUser,
        });
    } catch (err) {
        console.error("Error during :registration", err); // Print full error
        res.status(500).json({
            success: false,
            message: "Internal Error",
            error: err.message, // Send error details
        });
    }
};

module.exports = { loginController, registerController };
