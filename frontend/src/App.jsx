import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';

import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import EventFeed from './pages/EventFeed';
import EventDetail from './pages/EventDetail';
import MyTickets from './pages/MyTickets';
import AdminDashboard from './pages/AdminDashboard';
import AdminEventDetails from './pages/AdminEventDetails';
import CreateEvent from './pages/CreateEvent';
import QRScanner from './pages/QRScanner';

const ProtectedRoute = ({ children, requireAdmin }) => {
  const { user, loading } = React.useContext(AuthContext);

  if (loading) return <div className="container main-content"><div className="text-center mt-8">Loading...</div></div>;
  if (!user) return <Navigate to="/login" />;
  if (requireAdmin && user.role !== 'ADMIN') return <Navigate to="/" />;

  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Toaster position="top-right" />
        <div className="main-content">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            <Route path="/" element={<ProtectedRoute><EventFeed /></ProtectedRoute>} />
            <Route path="/events/:id" element={<ProtectedRoute><EventDetail /></ProtectedRoute>} />
            <Route path="/tickets" element={<ProtectedRoute><MyTickets /></ProtectedRoute>} />
            
            <Route path="/admin" element={<ProtectedRoute requireAdmin={true}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/events/:id" element={<ProtectedRoute requireAdmin={true}><AdminEventDetails /></ProtectedRoute>} />
            <Route path="/admin/events/new" element={<ProtectedRoute requireAdmin={true}><CreateEvent /></ProtectedRoute>} />
            <Route path="/admin/events/edit/:id" element={<ProtectedRoute requireAdmin={true}><CreateEvent /></ProtectedRoute>} />
            <Route path="/admin/scan" element={<ProtectedRoute requireAdmin={true}><QRScanner /></ProtectedRoute>} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
