import express from 'express';
import { geminiService } from '../services/gemini.js';
import { db } from '../models/index.js';

const router = express.Router();

router.post('/chat', async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  const { prompt } = req.body;
  // Send the mock DB data as context
  const contextData = {
    rides: db.rides,
    receipts: db.receipts,
    teams: db.teams,
    policies: db.policies
  };
  
  const responseText = await geminiService.chat(prompt, contextData);
  res.json({ message: responseText });
});

export default router;
