import React, { useState, useEffect } from 'react';
import api from '../api';
import EventCard from '../components/EventCard';
import { Search } from 'lucide-react';

const EventFeed = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await api.get('/events');
        setEvents(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const filteredEvents = events.filter(e => 
    e.title.toLowerCase().includes(search.toLowerCase()) || 
    e.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container main-content animate-fade-in">
      <div className="flex justify-between items-center mb-8" style={{ flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="title" style={{ marginBottom: '0.5rem' }}>Upcoming Events</h1>
          <p className="text-secondary">Discover and register for college events.</p>
        </div>
        
        <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
          <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input 
            type="text" 
            placeholder="Search events..." 
            className="input-field"
            style={{ paddingLeft: '2.5rem', marginBottom: 0 }}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center mt-8">Loading events...</div>
      ) : filteredEvents.length > 0 ? (
        <div className="grid grid-cols-3">
          {filteredEvents.map(event => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      ) : (
        <div className="text-center mt-8 text-secondary glass" style={{ padding: '3rem', borderRadius: '1rem' }}>
          <h3>No events found</h3>
          <p>Try adjusting your search criteria.</p>
        </div>
      )}
    </div>
  );
};

export default EventFeed;
