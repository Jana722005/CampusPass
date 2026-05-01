import React, { useState, useEffect } from 'react';
import api from '../api';
import TicketCard from '../components/TicketCard';

const MyTickets = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRegistrations = async () => {
      try {
        const { data } = await api.get('/registrations/my');
        setRegistrations(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchRegistrations();
  }, []);

  const handleCancelRegistration = (eventId) => {
    setRegistrations(registrations.filter(reg => reg.event._id !== eventId));
  };

  return (
    <div className="container main-content animate-fade-in">
      <h1 className="title">My Tickets</h1>
      <p className="subtitle">View your event registrations and QR codes.</p>

      {loading ? (
        <div className="text-center mt-8">Loading tickets...</div>
      ) : registrations.length > 0 ? (
        <div className="grid grid-cols-1" style={{ maxWidth: '800px', margin: '0 auto' }}>
          {registrations.map(reg => (
            <TicketCard key={reg._id} registration={reg} onCancel={handleCancelRegistration} />
          ))}
        </div>
      ) : (
        <div className="text-center mt-8 text-secondary glass" style={{ padding: '3rem', borderRadius: '1rem', maxWidth: '800px', margin: '0 auto' }}>
          <h3>No tickets found</h3>
          <p>You haven't registered for any events yet.</p>
        </div>
      )}
    </div>
  );
};

export default MyTickets;
