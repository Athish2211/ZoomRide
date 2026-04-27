import express from 'express';
import { zoomService } from '../services/zoom.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const meetings = await zoomService.getMeetings(req.user.id, req.user.zoom_token);
  res.json(meetings);
});

router.get('/:id', async (req, res) => {
  const meeting = await zoomService.getMeeting(req.params.id, req.user.zoom_token);
  if (!meeting) return res.status(404).json({ error: 'Not found' });
  res.json(meeting);
});

export default router;
