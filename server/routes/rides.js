import express from 'express';
import { db } from '../models/index.js';
import { uberService } from '../services/uber.js';

const router = express.Router();

router.get('/', (req, res) => {
  const userRides = db.rides.filter(r => r.user_id === req.user.id);
  res.json(userRides);
});

router.post('/', async (req, res) => {
  const { meeting_id, pickup, destination } = req.body;
  const estimate = await uberService.getFareEstimate(pickup, destination);
  
  const team = db.teams.find(t => t.id === req.user.team_id);
  const policy = db.policies.find(p => p.id === team.policy_id);
  
  const ride = {
    id: db.rides.length + 1,
    user_id: req.user.id,
    meeting_id,
    pickup,
    destination,
    cost: estimate.cost,
    booked_at: new Date().toISOString()
  };

  if (estimate.cost > policy.max_ride_cost) {
    ride.status = 'pending_approval';
    db.rides.push(ride);
    db.approvalRequests.push({
      id: db.approvalRequests.length + 1,
      ride_id: ride.id,
      requested_by: req.user.id,
      status: 'pending'
    });
    return res.json({ message: 'Ride outside policy, approval requested', ride });
  } else {
    const booking = await uberService.bookRide(pickup, destination);
    ride.status = booking.status;
    ride.uber_trip_id = booking.tripId;
    db.rides.push(ride);
    return res.json({ message: 'Ride booked successfully', ride });
  }
});

export default router;
