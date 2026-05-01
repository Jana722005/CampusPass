import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import toast from 'react-hot-toast';

const CreateEvent = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    eventDate: '',
    startTime: '',
    endTime: '',
    venue: '',
    totalCapacity: 100,
    tags: 'Event',
    emoji: '🎉',
    color: '#4F46E5'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const dataToSubmit = {
        ...formData,
        tags: formData.tags.split(',').map(t => t.trim()),
        totalCapacity: parseInt(formData.totalCapacity)
      };
      
      await api.post('/events', dataToSubmit);
      toast.success('Event created successfully!');
      navigate('/admin');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create event');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container main-content animate-fade-in">
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="title">Create New Event</h1>
        <p className="subtitle">Publish a new event for students to register.</p>

        <form onSubmit={handleSubmit} className="card glass card-body">
          <div className="grid grid-cols-2">
            <div className="input-group" style={{ gridColumn: '1 / -1' }}>
              <label className="input-label">Event Title</label>
              <input 
                type="text" 
                name="title"
                className="input-field" 
                value={formData.title}
                onChange={handleChange}
                required 
                placeholder="Tech Symposium 2026"
              />
            </div>

            <div className="input-group" style={{ gridColumn: '1 / -1' }}>
              <label className="input-label">Description</label>
              <textarea 
                name="description"
                className="input-field" 
                value={formData.description}
                onChange={handleChange}
                required 
                placeholder="Detailed description of the event..."
                rows="4"
              ></textarea>
            </div>

            <div className="input-group">
              <label className="input-label">Date</label>
              <input 
                type="date" 
                name="eventDate"
                className="input-field" 
                value={formData.eventDate}
                onChange={handleChange}
                required 
              />
            </div>

            <div className="input-group">
              <label className="input-label">Venue</label>
              <input 
                type="text" 
                name="venue"
                className="input-field" 
                value={formData.venue}
                onChange={handleChange}
                required 
                placeholder="Main Auditorium"
              />
            </div>

            <div className="input-group">
              <label className="input-label">Start Time</label>
              <input 
                type="time" 
                name="startTime"
                className="input-field" 
                value={formData.startTime}
                onChange={handleChange}
                required 
              />
            </div>

            <div className="input-group">
              <label className="input-label">End Time</label>
              <input 
                type="time" 
                name="endTime"
                className="input-field" 
                value={formData.endTime}
                onChange={handleChange}
                required 
              />
            </div>

            <div className="input-group">
              <label className="input-label">Total Capacity</label>
              <input 
                type="number" 
                name="totalCapacity"
                className="input-field" 
                value={formData.totalCapacity}
                onChange={handleChange}
                required 
                min="1"
              />
            </div>

            <div className="input-group">
              <label className="input-label">Tags (comma separated)</label>
              <input 
                type="text" 
                name="tags"
                className="input-field" 
                value={formData.tags}
                onChange={handleChange}
                placeholder="Tech, Workshop"
              />
            </div>

            <div className="input-group">
              <label className="input-label">Emoji</label>
              <input 
                type="text" 
                name="emoji"
                className="input-field" 
                value={formData.emoji}
                onChange={handleChange}
                placeholder="🎉"
              />
            </div>

            <div className="input-group">
              <label className="input-label">Theme Color</label>
              <input 
                type="color" 
                name="color"
                className="input-field" 
                style={{ padding: '0.25rem', height: '3rem' }}
                value={formData.color}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="flex gap-4 mt-4" style={{ gridColumn: '1 / -1' }}>
            <button type="button" onClick={() => navigate('/admin')} className="btn btn-outline" style={{ flex: 1 }}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={loading}>
              {loading ? 'Creating...' : 'Create Event'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEvent;
