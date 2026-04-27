export const db = {
  users: [
    { id: 1, zoom_user_id: 'admin1', name: 'Admin User', email: 'admin@zoomride.local', role: 'admin', team_id: 1 },
    { id: 2, zoom_user_id: 'emp1', name: 'Employee One', email: 'emp1@zoomride.local', role: 'employee', team_id: 1 },
  ],
  teams: [
    { id: 1, name: 'Engineering', policy_id: 1 }
  ],
  policies: [
    { id: 1, max_ride_cost: 50, allowed_hours_start: '08:00', allowed_hours_end: '18:00', geo_limit_radius_km: 10 }
  ],
  meetings: [
    { id: 1, zoom_meeting_id: 'zm1', user_id: 2, title: 'Client Sync', start_time: new Date(Date.now() + 86400000).toISOString(), venue_address: '123 Main St, Tech City', venue_detected: true },
    { id: 2, zoom_meeting_id: 'zm2', user_id: 2, title: 'Weekly Standup', start_time: new Date(Date.now() + 172800000).toISOString(), venue_address: '', venue_detected: false }
  ],
  rides: [
    { id: 1, user_id: 2, meeting_id: 1, uber_trip_id: 'trip1', status: 'completed', cost: 25.5, pickup: 'HQ', destination: '123 Main St, Tech City', booked_at: new Date(Date.now() - 86400000).toISOString() }
  ],
  receipts: [
    { id: 1, ride_id: 1, meeting_id: 1, amount: 25.5, currency: 'USD', pdf_url: 'http://mock/receipt.pdf', sent_to_finance: true }
  ],
  approvalRequests: []
};
