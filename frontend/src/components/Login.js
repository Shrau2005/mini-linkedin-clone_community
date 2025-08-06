import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FaEnvelope, FaLock, FaSignInAlt, FaLinkedin } from 'react-icons/fa';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const { email, password } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await login(formData);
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
            <FaSignInAlt />
            Welcome Back
          </h2>
          <p className="text-muted">Sign in to your LinkedIn Community account</p>
        </div>

        <form onSubmit={handleSubmit}>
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
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '20px', padding: '14px' }}
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-muted">
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#0077b5', textDecoration: 'none', fontWeight: '600' }}>
              Create one here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login; 