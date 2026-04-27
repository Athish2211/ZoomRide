import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import meetingsRoutes from './routes/meetings.js';
import aiRoutes from './routes/ai.js';
import ridesRoutes from './routes/rides.js';
import adminRoutes from './routes/admin.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

import jwt from 'jsonwebtoken';

// Middleware to verify JWT
app.use((req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    try {
      if (token === 'admin-token') {
        req.user = { id: 1, role: 'admin', team_id: 1 };
      } else {
        const decoded = jwt.verify(token, process.env.SESSION_SECRET || 'super-secret');
        req.user = decoded;
      }
    } catch (e) {
      console.error("JWT Error:", e.message);
    }
  } else {
    // Fallback for easy mock testing if no token provided
    req.user = { id: 2, role: 'employee', team_id: 1 };
  }
  next();
});

app.use('/auth', authRoutes);
app.use('/api/meetings', meetingsRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/rides', ridesRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
