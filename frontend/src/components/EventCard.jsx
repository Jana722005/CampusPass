import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users } from 'lucide-react';

const EventCard = ({ event }) => {
  const isFull = event.availableSeats === 0;

  return (
    <div className="card">
      <div 
        style={{ 
          height: '140px', 
          backgroundColor: event.color || 'var(--primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '4rem'
        }}
      >
        {event.emoji || '🎉'}
      </div>
      <div className="card-body">
        <div className="flex justify-between items-center mb-2">
          <span className="badge badge-primary">{event.tags?.[0] || 'Event'}</span>
          {isFull ? (
            <span className="badge badge-danger">Sold Out</span>
          ) : (
            <span className="badge badge-success">{event.availableSeats} spots left</span>
          )}
        </div>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{event.title}</h3>
        <p className="text-secondary" style={{ marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {event.description}
        </p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          <div className="flex items-center gap-2">
            <Calendar size={16} />
            <span>{new Date(event.eventDate).toLocaleDateString()} • {event.startTime} - {event.endTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={16} />
            <span>{event.venue}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users size={16} />
            <span>Capacity: {event.totalCapacity}</span>
          </div>
        </div>
        
        <Link to={`/events/${event._id}`} className="btn btn-outline" style={{ width: '100%' }}>
          View Details
        </Link>
      </div>
    </div>
  );
};

export default EventCard;
