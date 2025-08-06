import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FaLinkedin, FaSignOutAlt, FaUser, FaHome, FaSearch } from 'react-icons/fa';
import axios from 'axios';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Avatar initials
  const getInitials = (name) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  // Search users and posts
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    try {
      const [usersRes, postsRes] = await Promise.all([
        axios.get(`/api/users/search?q=${encodeURIComponent(search)}`),
        axios.get(`/api/posts/search?q=${encodeURIComponent(search)}`)
      ]);
      setSearchResults([
        ...usersRes.data.map(u => ({ type: 'user', ...u })),
        ...postsRes.data.map(p => ({ type: 'post', ...p }))
      ]);
      setShowResults(true);
    } catch (error) {
      setSearchResults([]);
      setShowResults(true);
    }
  };

  const handleResultClick = (result) => {
    setShowResults(false);
    setSearch('');
    if (result.type === 'user') {
      navigate(`/user/${result._id}`);
    } else if (result.type === 'post') {
      navigate(`/`); // Could navigate to a post detail page if implemented
    }
  };

  return (
    <nav style={{
      background: 'linear-gradient(90deg, #0077b5 60%, #005885 100%)',
      padding: '15px 0',
      boxShadow: '0 2px 8px rgba(0,119,181,0.13)',
      marginBottom: '30px',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div className="container" style={{ alignItems: 'center' }}>
        <div className="d-flex justify-between align-center" style={{ width: '100%' }}>
          <Link to="/" style={{ 
            textDecoration: 'none', 
            color: 'white', 
            fontSize: '26px', 
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            letterSpacing: '1px'
          }}>
            <FaLinkedin style={{ fontSize: '32px' }} />
            LinkedIn Community
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} style={{ position: 'relative', flex: 1, maxWidth: 400, margin: '0 32px' }}>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                className="form-control"
                placeholder="Search users or posts..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ paddingLeft: '38px', borderRadius: 24, background: '#f3f6f8' }}
                onFocus={() => searchResults.length > 0 && setShowResults(true)}
              />
              <FaSearch style={{ position: 'absolute', left: 12, top: 13, color: '#0077b5', fontSize: 18 }} />
            </div>
            {showResults && searchResults.length > 0 && (
              <div style={{
                position: 'absolute',
                top: 44,
                left: 0,
                right: 0,
                background: 'white',
                borderRadius: 8,
                boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
                zIndex: 1000,
                maxHeight: 320,
                overflowY: 'auto',
                padding: '8px 0'
              }}>
                {Array.isArray(searchResults) && searchResults.map((result, idx) => (
                  <div
                    key={result._id + idx}
                    onClick={() => handleResultClick(result)}
                    style={{
                      padding: '10px 18px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      borderBottom: idx !== searchResults.length - 1 ? '1px solid #f0f0f0' : 'none',
                      background: result.type === 'user' ? '#f8fafd' : '#fff'
                    }}
                  >
                    {result.type === 'user' ? (
                      <span className="avatar">{getInitials(result.name)}</span>
                    ) : (
                      <FaHome style={{ color: '#0077b5', fontSize: 18 }} />
                    )}
                    <span style={{ fontWeight: 600 }}>{result.type === 'user' ? result.name : result.content.slice(0, 40) + (result.content.length > 40 ? '...' : '')}</span>
                    {result.type === 'user' && <span className="text-muted" style={{ fontSize: 13, marginLeft: 8 }}>{result.email}</span>}
                  </div>
                ))}
              </div>
            )}
          </form>

          <div className="d-flex align-center gap-3">
            <Link to="/" className="btn btn-secondary" style={{ color: 'white', borderColor: 'white' }}>
              <FaHome style={{ marginRight: '5px' }} />
              Home
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/profile" className="btn btn-secondary" style={{ color: 'white', borderColor: 'white', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="avatar" style={{ width: 32, height: 32, fontSize: 15, marginRight: 0 }}>{getInitials(user?.name)}</span>
                  {user?.name}
                </Link>
                <button 
                  onClick={handleLogout} 
                  className="btn btn-secondary" 
                  style={{ color: 'white', borderColor: 'white' }}
                >
                  <FaSignOutAlt style={{ marginRight: '5px' }} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary" style={{ color: 'white', borderColor: 'white' }}>
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 