const pool = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();


// ================= Admin Register =================
const registerAdmin = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password)
    return res.status(400).json({ message: 'Username and password required' });

  try {
    // Check if username exists
    const exists = await pool.query('SELECT * FROM admins WHERE username=$1', [username]);
    if (exists.rows.length > 0) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await require('bcrypt').hash(password, saltRounds);

    // Insert into DB
    const result = await pool.query(
      'INSERT INTO admins (username, password_hash) VALUES ($1, $2) RETURNING id, username',
      [username, hashedPassword]
    );

    res.status(201).json({ message: 'Admin registered successfully', admin: result.rows[0] });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ================= Admin Login =================
const loginAdmin = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password)
    return res.status(400).json({ message: 'Username and password required' });

  try {
    const result = await pool.query('SELECT * FROM admins WHERE username=$1', [username]);
    if (result.rows.length === 0)
      return res.status(401).json({ message: 'Invalid username or password' });

    const admin = result.rows[0];
    const validPassword = await bcrypt.compare(password, admin.password_hash);

    if (!validPassword)
      return res.status(401).json({ message: 'Invalid username or password' });

    // Generate JWT
    const token = jwt.sign(
      { id: admin.id, username: admin.username },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ token, admin: { id: admin.id, username: admin.username } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ================= Get All Schemes =================
const getAllSchemes = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM schemes ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ================= Add Scheme =================
const addScheme = async (req, res) => {
  const { name, ministry, description, eligibility, target_group, state, benefits, launch_year, apply_link } = req.body;

  if (!name)
    return res.status(400).json({ message: 'Scheme name is required' });

  try {
    const query = `
      INSERT INTO schemes
      (name, ministry, description, eligibility, target_group, state, benefits, launch_year,apply_link)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      RETURNING *`;
    const values = [name, ministry, description, eligibility, target_group, state, benefits, launch_year,apply_link];

    const result = await pool.query(query, values);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ================= Update Scheme =================
const updateScheme = async (req, res) => {
  const { id } = req.params;
  const { name, ministry, description, eligibility, target_group, state, benefits, launch_year,apply_link } = req.body;

  try {
    const query = `
      UPDATE schemes SET
      name=$1, ministry=$2, description=$3, eligibility=$4,
      target_group=$5, state=$6, benefits=$7, launch_year=$8,apply_link=$9
      WHERE id=$10 RETURNING *`;
    const values = [name, ministry, description, eligibility, target_group, state, benefits, launch_year, apply_link, id];

    const result = await pool.query(query, values);
    if (result.rows.length === 0)
      return res.status(404).json({ message: 'Scheme not found' });

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ================= Delete Scheme =================
const deleteScheme = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM schemes WHERE id=$1 RETURNING *', [id]);
    if (result.rows.length === 0)
      return res.status(404).json({ message: 'Scheme not found' });

    res.json({ message: 'Scheme deleted successfully', scheme: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { registerAdmin, loginAdmin, getAllSchemes, addScheme, updateScheme, deleteScheme };
