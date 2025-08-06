import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FaUser, FaEnvelope, FaLock, FaUserPlus, FaLinkedin } from 'react-icons/fa';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    bio: ''
  });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const { name, email, password, confirmPassword, bio } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    setLoading(true);

    const result = await register({
      name,
      email,
      password,
      bio
    });
    
    if (result.success) {
      navigate('/');
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', paddingTop: '50px' }}>
      <div className="card">
        <div className="text-center mb-4">
          <div style={{ marginBottom: '16px' }}>
            <FaLinkedin style={{ fontSize: '48px', color: '#0077b5' }} />
          </div>
          <h2 style={{ color: '#0077b5', marginBottom: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <FaUserPlus />
            Join Our Community
          </h2>
          <p className="text-muted">Create your LinkedIn Community account</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <FaUser />
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={name}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <FaEnvelope />
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your email address"
              required
            />
          </div>

          <div className="form-group">
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <FaLock />
              Password
            </label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={handleChange}
              className="form-control"
              placeholder="Create a strong password (min 6 characters)"
              minLength="6"
              required
            />
          </div>

          <div className="form-group">
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <FaLock />
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={confirmPassword}
              onChange={handleChange}
              className="form-control"
              placeholder="Confirm your password"
              required
            />
          </div>

          <div className="form-group">
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
              Bio (Optional)
            </label>
            <textarea
              name="bio"
              value={bio}
              onChange={handleChange}
              className="form-control"
              placeholder="Tell us about yourself..."
              rows="3"
              maxLength="500"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '20px', padding: '14px' }}
            disabled={loading}
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-muted">
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#0077b5', textDecoration: 'none', fontWeight: '600' }}>
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register; 