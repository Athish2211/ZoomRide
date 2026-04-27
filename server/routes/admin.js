import express from 'express';
import { db } from '../models/index.js';

const router = express.Router();

// Middleware to ensure admin
router.use((req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  next();
});

router.get('/spend', (req, res) => {
  res.json({
    rides: db.rides,
    totalSpend: db.rides.reduce((acc, r) => acc + r.cost, 0),
    activeRides: db.rides.filter(r => r.status === 'confirmed').length,
    violations: db.approvalRequests.length
  });
});

router.get('/employees', (req, res) => {
  res.json(db.users);
});

export default router;
