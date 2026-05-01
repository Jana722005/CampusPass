import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    collegeEmail: '',
    password: '',
    role: 'STUDENT'
  });
  const [loading, setLoading] = useState(false);
  
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(formData.fullName, formData.collegeEmail, formData.password, formData.role);
      toast.success('Registration successful! Please login.');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="cosmic-bg"></div>
      <div className="auth-card glass animate-fade-in" style={{ maxWidth: '500px' }}>
        <h2 className="title text-center" style={{ fontSize: '2rem' }}>Create Account</h2>
        <p className="subtitle text-center mb-8">Join CampusPass to manage events</p>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">Full Name</label>
            <input 
              type="text" 
              name="fullName"
              className="input-field" 
              value={formData.fullName}
              onChange={handleChange}
              required 
              placeholder="John Doe"
            />
          </div>

          <div className="input-group">
            <label className="input-label">College Email</label>
            <input 
              type="email" 
              name="collegeEmail"
              className="input-field" 
              value={formData.collegeEmail}
              onChange={handleChange}
              required 
              placeholder="student@college.edu"
            />
          </div>
          
          <div className="input-group">
            <label className="input-label">Password</label>
            <input 
              type="password" 
              name="password"
              className="input-field" 
              value={formData.password}
              onChange={handleChange}
              required 
              placeholder="••••••••"
            />
          </div>

          <div className="input-group">
            <label className="input-label">Role</label>
            <select 
              name="role" 
              className="input-field"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="STUDENT">Student</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>
          
          <button type="submit" className="btn btn-primary w-full mt-4" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>
        
        <div className="text-center mt-8 text-secondary">
          Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 500 }}>Sign in here</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
