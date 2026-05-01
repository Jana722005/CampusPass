import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { Plus, Users, Calendar as CalendarIcon, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const { data } = await api.get('/events/admin/all');
      setEvents(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (window.confirm('Are you sure you want to cancel this event?')) {
      try {
        await api.delete(`/events/${id}`);
        toast.success('Event cancelled');
        fetchEvents();
      } catch (error) {
        toast.error('Failed to cancel event');
      }
    }
  };

  if (loading) return <div className="container main-content text-center">Loading dashboard...</div>;

  return (
    <div className="container main-content animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="title" style={{ marginBottom: '0.5rem' }}>Admin Dashboard</h1>
          <p className="text-secondary">Manage events and view analytics.</p>
        </div>
        <Link to="/admin/events/new" className="btn btn-primary">
          <Plus size={20} /> Create Event
        </Link>
      </div>

      <div className="grid grid-cols-3 mb-8">
        <div className="card glass card-body text-center">
          <h3 className="text-secondary mb-2">Total Events</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>{events.length}</p>
        </div>
        <div className="card glass card-body text-center">
          <h3 className="text-secondary mb-2">Active Events</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>{events.filter(e => !e.isCancelled).length}</p>
        </div>
        <div className="card glass card-body text-center">
          <h3 className="text-secondary mb-2">Total Capacity</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--warning)' }}>
            {events.reduce((acc, curr) => acc + curr.totalCapacity, 0)}
          </p>
        </div>
      </div>

      <div className="card glass" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--surface-color)', borderBottom: '1px solid var(--surface-border)' }}>
              <th style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>Event</th>
              <th style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>Date</th>
              <th style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>Registrations</th>
              <th style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>Status</th>
              <th style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map(event => {
              const registered = event.totalCapacity - event.availableSeats;
              const percentage = Math.round((registered / event.totalCapacity) * 100);
              
              return (
                <tr key={event._id} style={{ borderBottom: '1px solid var(--surface-border)' }}>
                  <td style={{ padding: '1rem 1.5rem' }}>
                    <div className="flex items-center gap-3">
                      <div style={{ fontSize: '2rem' }}>{event.emoji}</div>
                      <div>
                        <div style={{ fontWeight: 500 }}>{event.title}</div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{event.venue}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)' }}>
                    <div>{new Date(event.eventDate).toLocaleDateString()}</div>
                    <div style={{ fontSize: '0.875rem' }}>{event.startTime}</div>
                  </td>
                  <td style={{ padding: '1rem 1.5rem' }}>
                    <div className="flex items-center gap-2">
                      <Users size={16} className="text-secondary" />
                      <span>{registered} / {event.totalCapacity}</span>
                    </div>
                    <div style={{ width: '100%', height: '4px', background: 'var(--surface-border)', borderRadius: '2px', marginTop: '0.5rem' }}>
                      <div style={{ width: `${percentage}%`, height: '100%', background: percentage > 90 ? 'var(--danger)' : 'var(--primary)', borderRadius: '2px' }}></div>
                    </div>
                  </td>
                  <td style={{ padding: '1rem 1.5rem' }}>
                    {event.isCancelled ? (
                      <span className="badge badge-danger">Cancelled</span>
                    ) : new Date(event.eventDate) < new Date() ? (
                      <span className="badge badge-secondary" style={{ background: 'var(--surface-border)' }}>Past</span>
                    ) : (
                      <span className="badge badge-success">Active</span>
                    )}
                  </td>
                  <td style={{ padding: '1rem 1.5rem' }}>
                    <div className="flex gap-2 items-center">
                      <Link 
                        to={`/admin/events/${event._id}`}
                        className="btn btn-outline"
                        style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }}
                      >
                        View Reg
                      </Link>
                      {!event.isCancelled && (
                        <button 
                          onClick={() => handleCancel(event._id)}
                          style={{ background: 'transparent', border: 'none', color: 'var(--danger)', cursor: 'pointer', padding: '0.5rem', borderRadius: '0.25rem' }}
                          title="Cancel Event"
                        >
                          <Trash2 size={18} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {events.length === 0 && (
          <div className="text-center py-8 text-secondary" style={{ padding: '2rem' }}>
            No events found. Create one to get started!
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
