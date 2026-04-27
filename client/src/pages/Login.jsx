import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button, Card, GradientText } from '../components/ui';

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const token = searchParams.get('token');
    const role = searchParams.get('role');
    
    if (token) {
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
      if (role === 'admin') navigate('/admin');
      else navigate('/dashboard');
    }
  }, [searchParams, navigate]);

  const handleZoomLogin = () => {
    window.location.href = 'http://localhost:3000/auth/zoom';
  };

  const handleMockAdminLogin = () => {
    localStorage.setItem('token', 'admin-token');
    localStorage.setItem('role', 'admin');
    navigate('/admin');
  };

  const handleMockEmployeeLogin = () => {
    localStorage.setItem('token', 'employee-token');
    localStorage.setItem('role', 'employee');
    navigate('/dashboard');
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/30 rounded-full blur-[100px] animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-purple-500/30 rounded-full blur-[100px] animate-blob delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-pink-500/30 rounded-full blur-[100px] animate-blob delay-2000"></div>
      </div>
      
      <Card variant="glass" className="w-full max-w-lg p-8 relative z-10">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow-purple">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <GradientText className="text-4xl font-bold mb-3">ZoomRide</GradientText>
          <p className="text-white/60 text-lg">Intelligent ride management for meetings</p>
        </div>

        {searchParams.get('error') && (
          <div className="bg-red-500/20 border border-red-500/50 backdrop-blur-sm rounded-xl p-4 text-red-200 text-center mb-6">
            Authentication failed. Please try again.
          </div>
        )}

        <div className="space-y-4 mb-8">
          <Button 
            onClick={handleZoomLogin}
            size="lg"
            className="w-full py-4"
          >
            <svg className="w-5 h-5 mr-3 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.016 1.761c-5.632 0-10.224 4.545-10.224 10.134 0 5.589 4.593 10.134 10.224 10.134 5.632 0 10.224-4.545 10.224-10.134 0-5.589-4.592-10.134-10.224-10.134zm5.132 12.355l-3.328-2.493v2.09c0 .408-.344.752-.752.752H6.924c-.408 0-.752-.344-.752-.752v-4.108c0-.408.344-.752.752-.752h6.144c.408 0 .752.344.752.752v2.09l3.328-2.492c.184-.136.432-.136.616 0 .184.136.28.352.28.584v4.328c0 .232-.096.448-.28.584-.088.064-.192.096-.296.096-.112 0-.216-.032-.312-.104z" />
            </svg>
            Sign in with Zoom
          </Button>
          
          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-transparent text-white/40">or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button 
              onClick={handleMockEmployeeLogin}
              variant="secondary"
              size="lg"
              className="py-4"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Employee
            </Button>
            
            <Button 
              onClick={handleMockAdminLogin}
              variant="secondary"
              size="lg"
              className="py-4"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Admin
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
          <div className="text-center p-3 rounded-xl bg-white/5">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
              <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-white/80 text-xs font-medium">Smart Scheduling</p>
            <p className="text-white/40 text-[10px] mt-1">Auto-detect venues</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-white/5">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
              <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </div>
            <p className="text-white/80 text-xs font-medium">Real-time</p>
            <p className="text-white/40 text-[10px] mt-1">Trip tracking</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-white/5">
            <div className="w-10 h-10 bg-pink-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
              <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-white/80 text-xs font-medium">Cost Control</p>
            <p className="text-white/40 text-[10px] mt-1">Policy enforcement</p>
          </div>
        </div>
      </Card>
    </div>
  );
}