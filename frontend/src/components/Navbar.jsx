import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Ticket, LogOut, LayoutDashboard, QrCode } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  const isAdmin = user.role === 'ADMIN';

  return (
    <nav className="navbar glass">
      <div className="container nav-container">
        <Link to="/" className="nav-logo">
          <Ticket className="text-primary" size={28} />
          CampusPass
        </Link>
        <div className="nav-links">
          {!isAdmin && (
            <>
              <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Events</Link>
              <Link to="/tickets" className={`nav-link ${location.pathname === '/tickets' ? 'active' : ''}`}>My Tickets</Link>
            </>
          )}
          {isAdmin && (
            <>
              <Link to="/admin" className={`nav-link ${location.pathname === '/admin' ? 'active' : ''}`}>
                <LayoutDashboard size={20} style={{ marginRight: '4px', verticalAlign: 'middle', display: 'inline-block' }} /> Dashboard
              </Link>
              <Link to="/admin/scan" className={`nav-link ${location.pathname === '/admin/scan' ? 'active' : ''}`}>
                <QrCode size={20} style={{ marginRight: '4px', verticalAlign: 'middle', display: 'inline-block' }} /> Scanner
              </Link>
            </>
          )}
          <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.4rem 1rem' }}>
            <LogOut size={18} style={{ marginRight: '4px' }} /> Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
