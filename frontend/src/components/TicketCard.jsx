import React, { useState } from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';
import api from '../api';
import toast from 'react-hot-toast';

const TicketCard = ({ registration, onCancel }) => {
  const [cancelling, setCancelling] = useState(false);
  const { event } = registration;

  const handleCancel = async () => {
    if (window.confirm('Are you sure you want to cancel this registration?')) {
      setCancelling(true);
      try {
        await api.delete(`/registrations/${event._id}`);
        toast.success('Registration cancelled');
        if (onCancel) onCancel(event._id);
      } catch (error) {
        toast.error('Failed to cancel registration');
        setCancelling(false);
      }
    }
  };

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'row', overflow: 'hidden' }}>
      <div 
        style={{ 
          width: '200px', 
          backgroundColor: event.color || 'var(--primary)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
          borderRight: '2px dashed rgba(255,255,255,0.2)'
        }}
      >
        <div style={{ background: 'white', padding: '0.5rem', borderRadius: '0.5rem', marginBottom: '1rem' }}>
          <img src={registration.qrCodeImage} alt="QR Code" style={{ width: '120px', height: '120px', display: 'block' }} />
        </div>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '1px', opacity: 0.8, color: 'white' }}>
          SCAN AT ENTRY
        </div>
      </div>
      
      <div className="card-body" style={{ flex: 1, position: 'relative' }}>
        <div className="flex justify-between items-start mb-2">
          <span className="badge badge-primary">{event.tags?.[0] || 'Ticket'}</span>
          {registration.attendanceStatus ? (
            <span className="badge badge-success">Attended</span>
          ) : (
            <span className="badge badge-warning">Pending</span>
          )}
        </div>
        
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{event.title}</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          <div className="flex items-center gap-2">
            <Calendar size={16} />
            <span>{new Date(event.eventDate).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} />
            <span>{event.startTime} - {event.endTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={16} />
            <span>{event.venue}</span>
          </div>
        </div>

        {!registration.attendanceStatus && (
          <button 
            onClick={handleCancel}
            disabled={cancelling}
            className="btn btn-outline" 
            style={{ position: 'absolute', bottom: '1.5rem', right: '1.5rem', padding: '0.4rem 0.8rem', fontSize: '0.875rem', color: 'var(--danger)', borderColor: 'var(--danger)' }}
          >
            {cancelling ? 'Cancelling...' : 'Cancel Registration'}
          </button>
        )}
      </div>
    </div>
  );
};

export default TicketCard;
