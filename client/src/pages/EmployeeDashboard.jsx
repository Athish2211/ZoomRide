import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Badge, GradientText } from '../components/ui';

export default function EmployeeDashboard() {
  const [meetings, setMeetings] = useState([]);
  const [rides, setRides] = useState([]);
  const [stats, setStats] = useState({
    totalRides: 0,
    totalCost: 0,
    upcomingMeetings: 0
  });
  const [activeTab, setActiveTab] = useState('meetings');
  const navigate = useNavigate();

  useEffect(() => {
    const headers = { 'Authorization': `Bearer ${localStorage.getItem('token')}` };

    fetch('http://localhost:3000/api/meetings', { headers })
      .then(res => res.json())
      .then(data => {
        setMeetings(data);
        setStats(prev => ({ ...prev, upcomingMeetings: data.length }));
      })
      .catch(err => {
        console.error('Meetings fetch failed:', err);
        setMeetings([]);
        setStats(prev => ({ ...prev, upcomingMeetings: 0 }));
      });

    fetch('http://localhost:3000/api/rides', { headers })
      .then(res => res.json())
      .then(data => {
        setRides(data);
        setStats(prev => ({
          ...prev,
          totalRides: data.length,
          totalCost: data.reduce((sum, ride) => sum + ride.cost, 0)
        }));
      })
      .catch(err => {
        console.error('Rides fetch failed:', err);
        setRides([]);
        setStats(prev => ({ ...prev, totalRides: 0, totalCost: 0 }));
      });
  }, []);

  const formatDate = (date) => {
    const d = new Date(date);
    const now = new Date();
    const diff = d - now;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    
    if (hours < 0) return 'Past';
    if (hours < 1) return 'Soon';
    if (hours < 24) return `${hours}h`;
    return `${days}d`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <GradientText className="text-3xl font-bold mb-2">Dashboard</GradientText>
          <p className="text-white/60">Welcome back! Here's your ride overview.</p>
        </div>
        <Button variant="secondary" size="md">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Schedule
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card variant="glass" className="p-5 hover:scale-[1.02] transition-transform duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/50 text-xs mb-1 uppercase tracking-wider">Total Rides</p>
              <p className="text-3xl font-bold text-white">{stats.totalRides}</p>
            </div>
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <div className="w-16 h-1 bg-blue-500/30 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: '65%' }}></div>
            </div>
            <span className="text-white/40 text-xs">65% of monthly limit</span>
          </div>
        </Card>

        <Card variant="glass" className="p-5 hover:scale-[1.02] transition-transform duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/50 text-xs mb-1 uppercase tracking-wider">Total Spent</p>
              <p className="text-3xl font-bold text-white">${stats.totalCost.toFixed(2)}</p>
            </div>
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-green-500/20 text-green-400 text-xs">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
              +12% this month
            </span>
          </div>
        </Card>

        <Card variant="glass" className="p-5 hover:scale-[1.02] transition-transform duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/50 text-xs mb-1 uppercase tracking-wider">Upcoming</p>
              <p className="text-3xl font-bold text-white">{stats.upcomingMeetings}</p>
            </div>
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <div className="mt-3">
            <span className="text-white/40 text-xs">{stats.upcomingMeetings} meetings need rides</span>
          </div>
        </Card>
      </div>

      <div className="flex gap-2 border-b border-white/10">
        <button
          onClick={() => setActiveTab('meetings')}
          className={`px-4 py-3 font-medium transition-colors relative ${
            activeTab === 'meetings' ? 'text-white' : 'text-white/50 hover:text-white'
          }`}
        >
          Upcoming Meetings
          {activeTab === 'meetings' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"></div>
          )}
        </button>
        <button
          onClick={() => setActiveTab('rides')}
          className={`px-4 py-3 font-medium transition-colors relative ${
            activeTab === 'rides' ? 'text-white' : 'text-white/50 hover:text-white'
          }`}
        >
          Recent Rides
          {activeTab === 'rides' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"></div>
          )}
        </button>
      </div>

      {activeTab === 'meetings' && (
        <div className="space-y-3">
          {meetings.map(m => (
            <Card key={m.id} variant="glass" className="p-4 hover:bg-white/10 transition-all duration-300 group">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex flex-col items-center justify-center">
                    <span className="text-white/60 text-xs">
                      {new Date(m.start_time).toLocaleDateString('en-US', { month: 'short' })}
                    </span>
                    <span className="text-white text-lg font-bold">
                      {new Date(m.start_time).getDate()}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{m.title}</h3>
                    <div className="flex items-center gap-3 text-white/50 text-sm">
                      <span className="flex items-center gap-1">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {new Date(m.start_time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      {m.venue_detected && (
                        <span className="flex items-center gap-1">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          </svg>
                          {m.venue_address?.substring(0, 30)}...
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {m.venue_detected ? (
                    <>
                      <Badge variant="success" size="sm">Venue</Badge>
                      <Button 
                        onClick={() => navigate(`/book/${m.id}`)}
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        Book Ride
                      </Button>
                    </>
                  ) : (
                    <Badge variant="ghost" size="sm">Virtual</Badge>
                  )}
                </div>
              </div>
            </Card>
          ))}
          {meetings.length === 0 && (
            <Card variant="glass" className="p-12 text-center">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-white/60 mb-2">No upcoming meetings</p>
              <p className="text-white/40 text-sm">Your scheduled meetings will appear here</p>
            </Card>
          )}
        </div>
      )}

      {activeTab === 'rides' && (
        <Card variant="glass" className="overflow-hidden">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="px-4 py-3 text-left text-white/40 text-xs font-medium uppercase tracking-wider">Date</th>
                <th className="px-4 py-3 text-left text-white/40 text-xs font-medium uppercase tracking-wider">Destination</th>
                <th className="px-4 py-3 text-left text-white/40 text-xs font-medium uppercase tracking-wider">Cost</th>
                <th className="px-4 py-3 text-left text-white/40 text-xs font-medium uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {rides.map(r => (
                <tr key={r.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-4 py-4 text-white/80">
                    {new Date(r.booked_at).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-4 text-white/80">{r.destination}</td>
                  <td className="px-4 py-4 text-white">${r.cost}</td>
                  <td className="px-4 py-4">
                    <Badge 
                      variant={r.status === 'completed' ? 'success' : r.status === 'active' ? 'info' : 'warning'}
                      size="sm"
                    >
                      {r.status}
                    </Badge>
                  </td>
                </tr>
              ))}
              {rides.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-4 py-12 text-center">
                    <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                      </svg>
                    </div>
                    <p className="text-white/60">No rides booked yet</p>
                    <p className="text-white/40 text-sm">Book a ride for your upcoming meetings</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
