import jwt from 'jsonwebtoken';
import { usersDb } from '../storage/db.js';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

export function requireAuth(req, res, next) {
  const auth = req.headers.authorization || '';
  const [, token] = auth.split(' ');
  if (!token) return res.status(401).json({ message: 'Missing token' });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.userId = payload.sub;
    req.user = usersDb.data.users.find(u => u.id === req.userId) || null;
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid token' });
  }
}


