import jwt from 'jsonwebtoken';
import prisma from '../utils/prisma.js';

export const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Unauthorized' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await prisma.admin.findUnique({ where: { id: decoded.id } });
    if (!admin) return res.status(401).json({ error: 'Unauthorized' });

    req.admin = admin;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
};
