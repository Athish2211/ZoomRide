import express from 'express';
import jwt from 'jsonwebtoken';
import { db } from '../models/index.js';

const router = express.Router();

router.get('/zoom', (req, res) => {
  const clientId = process.env.ZOOM_CLIENT_ID;
  const redirectUri = encodeURIComponent(process.env.ZOOM_REDIRECT_URI);
  const zoomAuthUrl = `https://zoom.us/oauth/authorize?response_type=code&client_id=${clientId}&redirect_uri=${redirectUri}`;
  res.redirect(zoomAuthUrl);
});

router.get('/zoom/callback', async (req, res) => {
  const { code } = req.query;
  try {
    // Exchange code for token
    const credentials = Buffer.from(`${process.env.ZOOM_CLIENT_ID}:${process.env.ZOOM_CLIENT_SECRET}`).toString('base64');
    const tokenResponse = await fetch(`https://zoom.us/oauth/token?grant_type=authorization_code&code=${code}&redirect_uri=${encodeURIComponent(process.env.ZOOM_REDIRECT_URI)}`, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });
    const tokenData = await tokenResponse.json();

    if (!tokenData.access_token) {
      return res.redirect('http://localhost:5173/login?error=auth_failed');
    }

    // Get user profile
    const profileResponse = await fetch('https://api.zoom.us/v2/users/me', {
      headers: { 'Authorization': `Bearer ${tokenData.access_token}` }
    });
    const profileData = await profileResponse.json();

    // Check if user exists
    let user = db.users.find(u => u.zoom_user_id === profileData.id);
    if (!user) {
      user = {
        id: db.users.length + 1,
        zoom_user_id: profileData.id,
        name: profileData.first_name + ' ' + profileData.last_name,
        email: profileData.email,
        role: 'employee',
        team_id: 1
      };
      db.users.push(user);
    }

    // Generate JWT including zoom token
    const jwtToken = jwt.sign(
      { id: user.id, role: user.role, team_id: user.team_id, zoom_token: tokenData.access_token },
      process.env.SESSION_SECRET || 'super-secret',
      { expiresIn: '1h' }
    );

    // Redirect to frontend
    res.redirect(`http://localhost:5173/login?token=${jwtToken}&role=${user.role}`);
  } catch (error) {
    console.error(error);
    res.redirect('http://localhost:5173/login?error=server_error');
  }
});

export default router;
