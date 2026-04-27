import { db } from '../models/index.js';

export const zoomService = {
  async getMeetings(userId, zoomToken) {
    if (process.env.MOCK_ZOOM === 'true') {
      return db.meetings.filter(m => m.user_id === userId);
    }
    
    // Real API logic
    const response = await fetch('https://api.zoom.us/v2/users/me/meetings?type=upcoming', {
      headers: { 'Authorization': `Bearer ${zoomToken}` }
    });
    const data = await response.json();
    
    if (!data.meetings) return [];

    // Map Zoom meetings to our format, detecting venues
    return data.meetings.map(m => ({
      id: m.id,
      zoom_meeting_id: m.id,
      user_id: userId,
      title: m.topic,
      start_time: m.start_time,
      venue_address: m.location || '',
      venue_detected: !!(m.location && m.location.trim() !== '' && !m.location.startsWith('http'))
    }));
  },
  
  async getMeeting(meetingId, zoomToken) {
    if (process.env.MOCK_ZOOM === 'true') {
      return db.meetings.find(m => m.id === parseInt(meetingId) || m.zoom_meeting_id === meetingId);
    }

    // Real API logic
    const response = await fetch(`https://api.zoom.us/v2/meetings/${meetingId}`, {
      headers: { 'Authorization': `Bearer ${zoomToken}` }
    });
    const data = await response.json();

    return {
      id: data.id,
      zoom_meeting_id: data.id,
      title: data.topic,
      start_time: data.start_time,
      venue_address: data.location || '',
      venue_detected: !!(data.location && data.location.trim() !== '' && !data.location.startsWith('http'))
    };
  }
};
