const express = require('express');
const verifyUserToken = require('../middleware/verifyUserToken');
const {
  saveScheme,
  deleteSavedScheme,
  getSavedSchemes
} = require('../controllers/savedSchemeController');

const router = express.Router();

// Protected routes
router.post('/save', verifyUserToken, saveScheme);
router.get('/', verifyUserToken, getSavedSchemes);
router.delete('/:id', verifyUserToken, deleteSavedScheme);

module.exports = router;
