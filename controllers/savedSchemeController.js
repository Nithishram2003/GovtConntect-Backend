const pool = require('../config/db');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key';

// ================ Middleware: Authenticate User =================
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ message: 'Invalid token' });
  }
};

// ================ Save Scheme for User =================
const saveScheme = async (req, res) => {
  try {
    const userId = req.user.id;
    const { scheme_id } = req.body;

    if (!scheme_id) {
      return res.status(400).json({ message: 'Scheme ID is required' });
    }

    await pool.query(
      `INSERT INTO saved_schemes (user_id, scheme_id)
       VALUES ($1, $2)
       ON CONFLICT DO NOTHING`,
      [userId, scheme_id]
    );

    res.status(201).json({ message: 'Scheme saved successfully' });

  } catch (err) {
    console.error('Save Scheme Error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ================ Delete Saved Scheme =================
const deleteSavedScheme = async (req, res) => {
  try {
    const userId = req.user.id;
    const schemeId = req.params.id;

    await pool.query(
      'DELETE FROM saved_schemes WHERE user_id = $1 AND scheme_id = $2',
      [userId, schemeId]
    );

    res.json({ message: 'Saved scheme deleted successfully' });

  } catch (err) {
    console.error('Delete Scheme Error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ================ Get All Saved Schemes for User =================
const getSavedSchemes = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT s.id, s.name, s.ministry, s.description, s.launch_year
       FROM saved_schemes ss
       JOIN schemes s ON ss.scheme_id = s.id
       WHERE ss.user_id = $1`,
      [userId]
    );

    res.json(result.rows);

  } catch (err) {
    console.error('Get Saved Schemes Error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  authenticate,
  saveScheme,
  deleteSavedScheme,
  getSavedSchemes,
};
