import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { FaUser, FaEnvelope, FaClock, FaArrowLeft, FaUsers } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const UserProfile = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [userPosts, setUserPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, [id]);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const [userRes, postsRes] = await Promise.all([
        axios.get(`${process.env.REACT_APP_API_URL}/api/users/profile/${id}`),
        axios.get(`${process.env.REACT_APP_API_URL}/api/users/posts/${id}`)
      ]);
      setUser(userRes.data);
      setUserPosts(postsRes.data);
    } catch (error) {
      console.error('Error fetching user data:', error);
      toast.error('Failed to load user profile');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const getInitials = (name) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  if (loading) {
    return (
      <div className="text-center" style={{ padding: '50px' }}>
        <p>Loading profile...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center" style={{ padding: '50px' }}>
        <p>User not found</p>
        <Link to="/" className="btn btn-primary">
          <FaArrowLeft style={{ marginRight: '5px' }} />
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="main-content">
        <div className="mb-3">
          <Link to="/" className="btn btn-secondary">
            <FaArrowLeft style={{ marginRight: '5px' }} />
            Back to Home
          </Link>
        </div>

        <div className="card mb-4">
          <div className="text-center mb-4">
            <span className="avatar" style={{ width: '80px', height: '80px', fontSize: '32px', margin: '0 auto 16px' }}>
              {getInitials(user.name)}
            </span>
            <h2 style={{ color: '#0077b5', marginBottom: '10px' }}>
              {user.name}
            </h2>
          </div>

          <div className="row">
            <div className="col-md-6">
              <div className="form-group">
                <label style={{ fontWeight: '600', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <FaUser />
                  Full Name
                </label>
                <p style={{ margin: 0, padding: '12px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
                  {user.name}
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="form-group">
                <label style={{ fontWeight: '600', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <FaEnvelope />
                  Email
                </label>
                <p style={{ margin: 0, padding: '12px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
                  {user.email}
                </p>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label style={{ fontWeight: '600', marginBottom: '5px' }}>
              Bio
            </label>
            <p style={{ 
              margin: 0, 
              padding: '12px', 
              backgroundColor: '#f8f9fa', 
              borderRadius: '5px',
              minHeight: '60px'
            }}>
              {user.bio || 'No bio available.'}
            </p>
          </div>

          <div className="text-muted" style={{ fontSize: '14px', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <FaClock />
            Member since: {formatDate(user.createdAt)}
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '20px', color: '#0077b5', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FaUsers />
            Posts by {user.name}
          </h3>
          {Array.isArray(userPosts) && userPosts.length === 0 ? (
            <div className="card text-center">
              <p className="text-muted">This user hasn't created any posts yet.</p>
            </div>
          ) : (
            (Array.isArray(userPosts) ? userPosts : []).map(post => (
              <div key={post._id} className="card mb-3">
                <div className="d-flex justify-between align-center mb-3">
                  <div className="text-muted" style={{ fontSize: '14px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <FaClock />
                    {formatDate(post.createdAt)}
                  </div>
                </div>
                <p style={{ margin: 0, lineHeight: '1.6', fontSize: '15px' }}>
                  {post.content}
                </p>
                <div className="mt-3 text-muted" style={{ fontSize: '14px' }}>
                  {post.likes?.length || 0} likes • {post.comments?.length || 0} comments
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile; 