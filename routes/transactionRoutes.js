const express = require('express');
const router = express.Router();

const { getAllTransaction, addTransaction, deleteTransaction } = require('../controllers/transactionController');

// Get transactions (expects { userid } in request body)
router.post('/get-transactions', getAllTransaction);

// Add a new transaction
router.post('/add-transaction', addTransaction);
// Delete a transaction (expects { id } in request body)
router.post('/delete-transaction', deleteTransaction);

module.exports = router;