import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import toast from 'react-hot-toast';
import { Calendar, MapPin, Users, ArrowLeft, CheckCircle } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [showForm, setShowForm] = useState(false);
  
  const [formData, setFormData] = useState({
    studentName: user?.fullName || '',
    phoneNumber: '',
    rollNumber: '',
    isHosteller: false,
    year: '1st Year',
    department: ''
  });

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const { data } = await api.get(`/events/${id}`);
        setEvent(data);
      } catch (error) {
        toast.error('Event not found');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id, navigate]);

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setRegistering(true);
    try {
      await api.post(`/registrations/${id}`, formData);
      toast.success('Successfully registered! You can view your ticket in My Tickets.');
      navigate('/tickets');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setRegistering(false);
    }
  };

  if (loading) return <div className="container main-content text-center mt-8">Loading event details...</div>;
  if (!event) return null;

  const isFull = event.availableSeats === 0;

  return (
    <div className="container main-content animate-fade-in">
      <button onClick={() => navigate(-1)} className="btn btn-outline mb-8">
        <ArrowLeft size={16} /> Back to Events
      </button>

      <div className="grid" style={{ gridTemplateColumns: showForm ? '1fr 400px' : '1fr', gap: '2rem', transition: 'all 0.3s ease' }}>
        
        <div className="card glass" style={{ height: 'fit-content' }}>
          <div 
            style={{ 
              height: '250px', 
              backgroundColor: event.color || 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '8rem',
              backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(0,0,0,0.1) 100%)'
            }}
          >
            {event.emoji || '🎉'}
          </div>
          <div className="card-body" style={{ padding: '3rem' }}>
            <div className="flex justify-between items-start mb-6">
              <h1 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.02em' }}>{event.title}</h1>
              {isFull ? (
                <span className="badge badge-danger" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>Sold Out</span>
              ) : (
                <span className="badge badge-success" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>{event.availableSeats} spots left</span>
              )}
            </div>
            
            <div className="flex gap-2 mb-8 flex-wrap">
              {event.tags?.map(tag => (
                <span key={tag} className="badge badge-primary">{tag}</span>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem', padding: '2rem', background: 'rgba(0,0,0,0.2)', borderRadius: '1rem', border: '1px solid var(--surface-border)' }}>
              <div className="flex items-center gap-4">
                <div style={{ padding: '1rem', background: 'rgba(79, 70, 229, 0.1)', borderRadius: '0.75rem', color: 'var(--primary)' }}>
                  <Calendar size={28} />
                </div>
                <div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Date & Time</p>
                  <p style={{ fontWeight: 600, fontSize: '1.125rem' }}>{new Date(event.eventDate).toLocaleDateString()}</p>
                  <p style={{ color: 'var(--text-secondary)' }}>{event.startTime} - {event.endTime}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '0.75rem', color: 'var(--accent)' }}>
                  <MapPin size={28} />
                </div>
                <div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Venue</p>
                  <p style={{ fontWeight: 600, fontSize: '1.125rem' }}>{event.venue}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div style={{ padding: '1rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '0.75rem', color: 'var(--warning)' }}>
                  <Users size={28} />
                </div>
                <div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Capacity</p>
                  <p style={{ fontWeight: 600, fontSize: '1.125rem' }}>{event.totalCapacity} Students</p>
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '3rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 700 }}>About this Event</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.125rem' }}>
                {event.description}
              </p>
            </div>

            {!showForm && (
              <button 
                onClick={() => setShowForm(true)} 
                className="btn btn-primary" 
                style={{ width: '100%', padding: '1.25rem', fontSize: '1.25rem', fontWeight: 600 }}
                disabled={isFull}
              >
                {isFull ? 'Event is Full' : 'Proceed to Registration'}
              </button>
            )}
          </div>
        </div>

        {showForm && (
          <div className="card glass animate-fade-in" style={{ height: 'fit-content' }}>
            <div className="card-body" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={24} className="text-primary" />
                Student Details
              </h3>
              <p className="text-secondary mb-6">Please fill out your details to complete the registration.</p>

              <form onSubmit={handleRegister}>
                <div className="input-group">
                  <label className="input-label">Full Name</label>
                  <input 
                    type="text" 
                    name="studentName"
                    className="input-field" 
                    value={formData.studentName}
                    onChange={handleChange}
                    required 
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phoneNumber"
                    className="input-field" 
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    required 
                    placeholder="e.g. 9876543210"
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">Roll Number</label>
                  <input 
                    type="text" 
                    name="rollNumber"
                    className="input-field" 
                    value={formData.rollNumber}
                    onChange={handleChange}
                    required 
                    placeholder="e.g. 21CS101"
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">Department</label>
                  <input 
                    type="text" 
                    name="department"
                    className="input-field" 
                    value={formData.department}
                    onChange={handleChange}
                    required 
                    placeholder="e.g. Computer Science"
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">Year of Study</label>
                  <select 
                    name="year" 
                    className="input-field"
                    value={formData.year}
                    onChange={handleChange}
                    required
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="PG/Other">PG/Other</option>
                  </select>
                </div>

                <div className="input-group" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '2rem', marginBottom: '2rem' }}>
                  <input 
                    type="checkbox" 
                    name="isHosteller"
                    id="isHosteller"
                    checked={formData.isHosteller}
                    onChange={handleChange}
                    style={{ width: '1.25rem', height: '1.25rem', accentColor: 'var(--primary)' }}
                  />
                  <label htmlFor="isHosteller" style={{ fontWeight: 500, cursor: 'pointer' }}>I am a Hosteller</label>
                </div>

                <div className="flex gap-4">
                  <button type="button" onClick={() => setShowForm(false)} className="btn btn-outline" style={{ flex: 1 }}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" style={{ flex: 2 }} disabled={registering}>
                    {registering ? 'Submitting...' : 'Confirm Registration'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default EventDetail;
