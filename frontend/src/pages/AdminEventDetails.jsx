import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { ArrowLeft, CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminEventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [registrations, setRegistrations] = useState([]);
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [eventRes, regsRes] = await Promise.all([
          api.get(`/events/${id}`),
          api.get(`/registrations/event/${id}`)
        ]);
        setEvent(eventRes.data);
        setRegistrations(regsRes.data);
      } catch (error) {
        toast.error('Failed to load event details');
        navigate('/admin');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, navigate]);

  if (loading) return <div className="container main-content text-center mt-8">Loading details...</div>;
  if (!event) return null;

  const attendedCount = registrations.filter(r => r.attendanceStatus).length;

  return (
    <div className="container main-content animate-fade-in">
      <button onClick={() => navigate('/admin')} className="btn btn-outline mb-8">
        <ArrowLeft size={16} /> Back to Dashboard
      </button>

      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="title" style={{ marginBottom: '0.5rem' }}>{event.title} - Registrations</h1>
          <p className="text-secondary">View and manage all registered students.</p>
        </div>
        <div className="flex gap-4">
          <div className="card glass card-body text-center" style={{ padding: '1rem 2rem' }}>
            <h4 className="text-secondary mb-1">Registered</h4>
            <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>{registrations.length} / {event.totalCapacity}</p>
          </div>
          <div className="card glass card-body text-center" style={{ padding: '1rem 2rem' }}>
            <h4 className="text-secondary mb-1">Attended</h4>
            <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent)' }}>{attendedCount}</p>
          </div>
        </div>
      </div>

      <div className="card glass" style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
          <thead>
            <tr style={{ background: 'var(--surface-color)', borderBottom: '1px solid var(--surface-border)' }}>
              <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Student Name</th>
              <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Roll No.</th>
              <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Phone</th>
              <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Dept & Year</th>
              <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Hostel</th>
              <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Attendance</th>
            </tr>
          </thead>
          <tbody>
            {registrations.map(reg => (
              <tr key={reg._id} style={{ borderBottom: '1px solid var(--surface-border)' }}>
                <td style={{ padding: '1rem' }}>
                  <div style={{ fontWeight: 500 }}>{reg.studentName}</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{reg.user.collegeEmail}</div>
                </td>
                <td style={{ padding: '1rem', fontWeight: 500 }}>{reg.rollNumber}</td>
                <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{reg.phoneNumber}</td>
                <td style={{ padding: '1rem' }}>
                  <div>{reg.department}</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{reg.year}</div>
                </td>
                <td style={{ padding: '1rem' }}>
                  {reg.isHosteller ? <span className="badge badge-primary">Yes</span> : <span className="badge badge-secondary" style={{ background: 'var(--surface-border)' }}>No</span>}
                </td>
                <td style={{ padding: '1rem' }}>
                  {reg.attendanceStatus ? (
                    <div className="flex items-center gap-1" style={{ color: 'var(--accent)' }}>
                      <CheckCircle size={18} /> <span style={{ fontWeight: 500 }}>Present</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-secondary">
                      <XCircle size={18} /> <span>Pending</span>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {registrations.length === 0 && (
          <div className="text-center py-8 text-secondary" style={{ padding: '3rem' }}>
            No students have registered for this event yet.
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminEventDetails;
