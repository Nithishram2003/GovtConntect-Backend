const express = require('express');
const router = express.Router();
const { getAllSchemes, getSchemeById } = require('../controllers/schemeController');

// Public routes
router.get('/', getAllSchemes);      // GET /api/schemes?state=&ministry=&q=
router.get('/:id', getSchemeById);   // GET /api/schemes/:id

module.exports = router;
