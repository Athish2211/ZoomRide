import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Badge, GradientText, Input } from '../components/ui';

export default function BookRide() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meeting, setMeeting] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pickupLocation, setPickupLocation] = useState('Office HQ');
  const [vehicleType, setVehicleType] = useState('standard');
  const [passengers, setPassengers] = useState('1');
  const [estimatedTime, setEstimatedTime] = useState('15 mins');
  const [estimatedCost, setEstimatedCost] = useState(25.50);

  useEffect(() => {
    fetch(`http://localhost:3000/api/meetings/${id}`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    })
      .then(res => res.json())
      .then(data => {
        setMeeting(data);
        const cost = Math.floor(Math.random() * 30) + 15;
        setEstimatedCost(cost);
      });
  }, [id]);

  const handleBook = () => {
    setLoading(true);
    fetch('http://localhost:3000/api/rides', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify({
        meeting_id: meeting.id,
        pickup: pickupLocation,
        destination: meeting.venue_address
      })
    })
      .then(res => res.json())
      .then(data => {
        navigate('/dashboard');
      })
      .finally(() => setLoading(false));
  };

  const vehicleOptions = {
    standard: { name: 'Standard', icon: '🚗', multiplier: 1 },
    comfort: { name: 'Comfort', icon: '🚙', multiplier: 1.3 },
    premium: { name: 'Premium', icon: '🏎️', multiplier: 1.8 }
  };

  if (!meeting) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card variant="glass" className="p-8 text-center">
          <div className="w-16 h-16 border-4 border-white/20 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white/60">Loading meeting details...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="text-center">
        <GradientText className="text-4xl font-bold mb-2">Book Your Ride</GradientText>
        <p className="text-white/60">Smart transportation for your meeting</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card variant="glass" className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Meeting Details
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-white/5 rounded-xl">
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-semibold text-lg">{meeting.title}</h4>
                  <p className="text-white/50 text-sm">Meeting</p>
                </div>
                <Badge variant="info" size="sm">Upcoming</Badge>
              </div>

              <div className="flex items-start gap-4 p-4 bg-white/5 rounded-xl">
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-medium">
                    {new Date(meeting.start_time).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      month: 'long', 
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                  <p className="text-white/50 text-sm">Meeting time</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-white/5 rounded-xl">
                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-medium">{meeting.venue_address}</p>
                  <p className="text-white/50 text-sm">Destination venue</p>
                </div>
              </div>
            </div>
          </Card>

          <Card variant="glass" className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              </svg>
              Ride Options
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-white/70 text-sm font-medium mb-2">Pickup Location</label>
                <Input
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  placeholder="Enter pickup location"
                />
              </div>

              <div>
                <label className="block text-white/70 text-sm font-medium mb-2">Vehicle Type</label>
                <div className="grid grid-cols-3 gap-3">
                  {Object.entries(vehicleOptions).map(([key, value]) => (
                    <button
                      key={key}
                      onClick={() => setVehicleType(key)}
                      className={`p-4 rounded-xl border transition-all ${
                        vehicleType === key
                          ? 'bg-blue-500/20 border-blue-500 text-white'
                          : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                      }`}
                    >
                      <span className="text-2xl block mb-1">{value.icon}</span>
                      <span className="text-sm font-medium">{value.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-white/70 text-sm font-medium mb-2">Passengers</label>
                <select 
                  value={passengers}
                  onChange={(e) => setPassengers(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  {[1,2,3,4,5,6].map(n => (
                    <option key={n} value={n} className="bg-gray-900">{n} Passenger{n > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card variant="glass" className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              Summary
            </h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-white/60">Estimated Time</span>
                <span className="text-white font-medium">{estimatedTime}</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-white/60">Distance</span>
                <span className="text-white font-medium">12.5 km</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-white/60">Vehicle</span>
                <span className="text-white font-medium">{vehicleOptions[vehicleType].name}</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-white/60">Base Fare</span>
                <span className="text-white font-medium">$15.00</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-white/60">Service Fee</span>
                <span className="text-white font-medium">$2.50</span>
              </div>
              
              <div className="pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-white font-medium">Total</span>
                  <span className="text-3xl font-bold text-white">
                    ${(estimatedCost * vehicleOptions[vehicleType].multiplier).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <Button 
              onClick={handleBook}
              disabled={loading}
              size="lg"
              className="w-full mt-6"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                  Booking...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Confirm Booking
                </>
              )}
            </Button>
          </Card>

          <Card variant="glass" className="p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-medium mb-1">Smart Scheduling</h4>
                <p className="text-white/50 text-sm">AI calculates optimal pickup time based on traffic and meeting schedule</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}