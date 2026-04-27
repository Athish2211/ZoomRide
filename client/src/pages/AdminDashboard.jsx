import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Badge, GradientText } from '../components/ui';

export default function AdminDashboard() {
  const [data, setData] = useState({ totalSpend: 0, activeRides: 0, violations: 0, rides: [] });
  const [analytics, setAnalytics] = useState({
    weeklySpend: 0,
    monthlySpend: 0,
    topDestinations: [],
    userActivity: []
  });
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:3000/api/admin/spend', {
      headers: { 'Authorization': 'Bearer admin-token' }
    })
      .then(res => res.json())
      .then(d => {
        // Safeguard against missing fields or undefined data
        const safeData = d && typeof d.totalSpend === 'number' ? d : { totalSpend: 0, rides: [] };
        setData(safeData);
        setAnalytics({
          weeklySpend: (safeData.totalSpend || 0) * 0.25,
          monthlySpend: (safeData.totalSpend || 0),
          topDestinations: [
            { name: 'Downtown Office', count: 15 },
            { name: 'Airport Terminal', count: 8 },
            { name: 'Conference Center', count: 6 },
            { name: 'Client Site A', count: 4 }
          ],
          userActivity: [
            { user: 'John Doe', rides: 12, spend: 245 },
            { user: 'Jane Smith', rides: 8, spend: 156 },
            { user: 'Mike Johnson', rides: 6, spend: 98 },
            { user: 'Sarah Wilson', rides: 5, spend: 87 }
          ]
        });
      })
      .catch(err => {
        console.error('Admin spend fetch failed:', err);
        // Fallback defaults to keep UI rendering
        setData({ totalSpend: 0, activeRides: 0, violations: 0, rides: [] });
        setAnalytics({ weeklySpend: 0, monthlySpend: 0, topDestinations: [], userActivity: [] });
      });
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <GradientText className="text-3xl font-bold mb-2">Admin Control</GradientText>
          <p className="text-white/60">System overview and management</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={() => navigate('/admin/ai')} variant="secondary" size="md">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            AI Analytics
          </Button>
          <Button variant="danger" size="md">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Settings
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card variant="glass" className="p-5 hover:scale-[1.02] transition-transform duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <Badge variant="success" size="sm">+12%</Badge>
          </div>
          <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Total Spend</p>
          <p className="text-2xl font-bold text-white">${data.totalSpend.toFixed(2)}</p>
        </Card>

        <Card variant="glass" className="p-5 hover:scale-[1.02] transition-transform duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </div>
            <Badge variant="info" size="sm">Live</Badge>
          </div>
          <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Active Rides</p>
          <p className="text-2xl font-bold text-white">{data.activeRides}</p>
        </Card>

        <Card variant="glass" className="p-5 hover:scale-[1.02] transition-transform duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 15.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <Badge variant="danger" size="sm">Alert</Badge>
          </div>
          <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Violations</p>
          <p className="text-2xl font-bold text-white">{data.violations}</p>
        </Card>

        <Card variant="glass" className="p-5 hover:scale-[1.02] transition-transform duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <span className="text-green-400 text-xs">On track</span>
          </div>
          <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Weekly Spend</p>
          <p className="text-2xl font-bold text-white">${analytics.weeklySpend.toFixed(2)}</p>
        </Card>
      </div>

      <div className="flex gap-2 border-b border-white/10">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-3 font-medium transition-colors relative ${
            activeTab === 'overview' ? 'text-white' : 'text-white/50 hover:text-white'
          }`}
        >
          Overview
          {activeTab === 'overview' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"></div>
          )}
        </button>
        <button
          onClick={() => setActiveTab('rides')}
          className={`px-4 py-3 font-medium transition-colors relative ${
            activeTab === 'rides' ? 'text-white' : 'text-white/50 hover:text-white'
          }`}
        >
          All Rides
          {activeTab === 'rides' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"></div>
          )}
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-4 py-3 font-medium transition-colors relative ${
            activeTab === 'analytics' ? 'text-white' : 'text-white/50 hover:text-white'
          }`}
        >
          Analytics
          {activeTab === 'analytics' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"></div>
          )}
        </button>
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card variant="glass" className="p-6">
            <div className="flex items-center justify-between mb-6">
              <GradientText className="text-lg font-bold">Top Destinations</GradientText>
              <Badge variant="info" size="sm">This Month</Badge>
            </div>
            <div className="space-y-4">
              {analytics.topDestinations.map((dest, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <span className="text-white font-medium">{dest.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                        style={{ width: `${(dest.count / 15) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-white/60 text-sm w-12 text-right">{dest.count} rides</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card variant="glass" className="p-6">
            <div className="flex items-center justify-between mb-6">
              <GradientText className="text-lg font-bold">User Activity</GradientText>
              <Badge variant="info" size="sm">Top Users</Badge>
            </div>
            <div className="space-y-4">
              {analytics.userActivity.map((user, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-white font-medium">{user.user}</p>
                      <p className="text-white/50 text-xs">{user.rides} rides</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">${user.spend}</p>
                    <p className="text-white/40 text-xs">total spend</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'rides' && (
        <Card variant="glass" className="overflow-hidden">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="px-4 py-3 text-left text-white/40 text-xs font-medium uppercase tracking-wider">Ride ID</th>
                <th className="px-4 py-3 text-left text-white/40 text-xs font-medium uppercase tracking-wider">Destination</th>
                <th className="px-4 py-3 text-left text-white/40 text-xs font-medium uppercase tracking-wider">Cost</th>
                <th className="px-4 py-3 text-left text-white/40 text-xs font-medium uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-white/40 text-xs font-medium uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {data.rides.map(r => (
                <tr key={r.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-4 py-4">
                    <span className="text-white/80 font-mono text-sm">#{r.id}</span>
                  </td>
                  <td className="px-4 py-4 text-white/80">{r.destination}</td>
                  <td className="px-4 py-4 text-white font-medium">${r.cost}</td>
                  <td className="px-4 py-4">
                    <Badge 
                      variant={r.status === 'completed' ? 'success' : r.status === 'active' ? 'info' : 'warning'}
                      size="sm"
                    >
                      {r.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">View</Button>
                      <Button variant="ghost" size="sm">Edit</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {activeTab === 'analytics' && (
        <Card variant="glass" className="p-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <GradientText className="text-2xl font-bold mb-2">Advanced Analytics</GradientText>
          <p className="text-white/60 mb-6">Use the AI Assistant for deep insights and custom reports</p>
          <Button onClick={() => navigate('/admin/ai')}>
            Open AI Analytics
          </Button>
        </Card>
      )}
    </div>
  );
}
