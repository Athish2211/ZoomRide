import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import EmployeeDashboard from './pages/EmployeeDashboard';
import AdminDashboard from './pages/AdminDashboard';
import BookRide from './pages/BookRide';
import AIAssistant from './pages/AIAssistant';
import { GradientText } from './components/ui';

const NavItem = ({ to, icon, children }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link 
      to={to} 
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
        isActive 
          ? 'bg-white/10 text-white shadow-inner-glow' 
          : 'text-white/60 hover:text-white hover:bg-white/5'
      }`}
    >
      {icon}
      <span className="font-medium">{children}</span>
    </Link>
  );
};

const Sidebar = ({ role, onLogout }) => {
  const isAdmin = role === 'admin';
  
  return (
    <aside className="w-64 bg-white/5 backdrop-blur-xl border-r border-white/10 p-4 flex flex-col">
      <div className="mb-8">
        <Link to={isAdmin ? '/admin' : '/dashboard'} className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-glow-purple">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <GradientText className="text-xl font-bold">ZoomRide</GradientText>
        </Link>
      </div>

      <nav className="flex-1 space-y-2">
        {isAdmin ? (
          <>
            <NavItem to="/admin" icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            }>
              Dashboard
            </NavItem>
            <NavItem to="/admin/ai" icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            }>
              AI Analytics
            </NavItem>
          </>
        ) : (
          <>
            <NavItem to="/dashboard" icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            }>
              Dashboard
            </NavItem>
          </>
        )}
      </nav>

      <div className="border-t border-white/10 pt-4 mt-4">
        <button 
          onClick={onLogout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-white/60 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

function App() {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    window.location.href = '/login';
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-background via-purple-950/20 to-background"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[128px] animate-blob"></div>
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px] animate-blob delay-1000"></div>
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-[128px] animate-blob delay-2000"></div>
        
        <div className="relative z-10 flex min-h-screen">
          {token && <Sidebar role={role} onLogout={handleLogout} />}
          
          <main className="flex-1 flex flex-col">
            <header className="h-16 bg-white/5 backdrop-blur-xl border-b border-white/10 px-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-white/40 text-sm">
                  {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  {role === 'admin' ? 'A' : 'E'}
                </div>
                <div className="text-right">
                  <p className="text-white text-sm font-medium">{role === 'admin' ? 'Admin' : 'Employee'}</p>
                  <p className="text-white/40 text-xs">ZoomRide User</p>
                </div>
              </div>
            </header>
            
            <div className="flex-1 p-6 overflow-auto">
              <Routes>
                <Route path="/" element={<Navigate to={token ? (role === 'admin' ? '/admin' : '/dashboard') : '/login'} />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={token ? <EmployeeDashboard /> : <Navigate to="/login" />} />
                <Route path="/admin" element={token && role === 'admin' ? <AdminDashboard /> : <Navigate to="/login" />} />
                <Route path="/book/:id" element={token ? <BookRide /> : <Navigate to="/login" />} />
                <Route path="/admin/ai" element={token && role === 'admin' ? <AIAssistant /> : <Navigate to="/login" />} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;