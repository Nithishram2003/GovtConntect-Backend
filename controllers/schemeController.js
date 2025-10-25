const pool = require('../config/db');

// ================ Get All Schemes / Filtered =================
const getAllSchemes = async (req, res) => {
  try {
    const { state, ministry, q } = req.query;

    let query = `SELECT id, name, ministry, description, eligibility, target_group, state, benefits, launch_year 
                 FROM schemes WHERE is_active = true`;
    let values = [];
    let conditions = [];

    if (state) {
      values.push(`%${state}%`);
      conditions.push(`state ILIKE $${values.length}`);
    }

    if (ministry) {
      values.push(`%${ministry}%`);
      conditions.push(`ministry ILIKE $${values.length}`);
    }

    if (q) {
      values.push(`%${q}%`, `%${q}%`);
      conditions.push(`(name ILIKE $${values.length - 1} OR description ILIKE $${values.length})`);
    }

    if (conditions.length > 0) {
      query += ' AND ' + conditions.join(' AND ');
    }

    query += ' ORDER BY launch_year DESC LIMIT 1000';

    const result = await pool.query(query, values);
    res.json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ================ Get Single Scheme by ID =================
const getSchemeById = async (req, res) => {
  try {
    const { id } = req.params;

    const query = `SELECT id, name, ministry, description, eligibility, target_group, state, benefits, launch_year, apply_link 
                   FROM schemes WHERE id=$1 AND is_active = true`;
    const result = await pool.query(query, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Scheme not found' });
    }

    res.json(result.rows[0]);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getAllSchemes, getSchemeById };
