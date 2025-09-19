const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'secret';

module.exports = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: 'No token provided' });

    const token = authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'No token provided' });

    const payload = jwt.verify(token, JWT_SECRET);

    req.userId = payload.id || payload._id; // attach userId from JWT
    if (!req.userId) return res.status(401).json({ message: 'Invalid token: missing userId' });

    next();
  } catch (err) {
    console.error('AuthJWT Error:', err);
    return res.status(401).json({ message: 'Invalid token' });
  }
};
