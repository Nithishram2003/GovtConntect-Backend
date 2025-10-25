const express = require('express');
const router = express.Router();
const verifyAdminToken = require('../middleware/verifyAdminToken');
const { registerAdmin, loginAdmin, getAllSchemes, addScheme, updateScheme, deleteScheme } = require('../controllers/adminController');

// Public route: login
router.post('/register', registerAdmin);
router.post('/login', loginAdmin);

// Protected routes
router.get('/schemes', verifyAdminToken, getAllSchemes);
router.post('/schemes', verifyAdminToken, addScheme);
router.put('/schemes/:id', verifyAdminToken, updateScheme);
router.delete('/schemes/:id', verifyAdminToken, deleteScheme);

module.exports = router;
