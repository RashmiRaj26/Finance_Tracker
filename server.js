const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const colors = require('colors');
const connectDB = require('./config/connectDb');

dotenv.config();

// Database connection
connectDB();

// Create express app
const app = express();

// Middlewares
app.use(morgan('dev')); 
app.use(express.json());
app.use(cors({ origin: 'http://localhost:3000' }));  // Ensure your frontend is running on this port

// Routes
//user routes
app.use('/api/v1/users', require('./routes/userRoutes'));
//transaction routes
app.use('/api/v1/transactions',require('./routes/transactionRoutes'))

// Port
const PORT = process.env.PORT || 3002;  // Fix for environment variable fallback

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
