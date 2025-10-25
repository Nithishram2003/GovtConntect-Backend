const jwt = require('jsonwebtoken');
require('dotenv').config();

/**
 * Middleware to verify User JWT token
 */
function verifyUserToken(req, res, next) {
  try {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
      return res.status(401).json({ message: 'Authorization header missing' });
    }

    // Expect header format: "Bearer <token>"
    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: 'Token missing' });
    }

    // Verify the token using your secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Optional: if your JWT has roles or flags, ensure it's a user
    // if (decoded.isAdmin) return res.status(403).json({ message: 'Admins not allowed here' });

    // Attach user info to request
    req.user = decoded;

    next();

  } catch (err) {
    console.error('User Token Verification Error:', err);
    return res.status(403).json({ message: 'Invalid or expired token' });
  }
}

module.exports = verifyUserToken;
