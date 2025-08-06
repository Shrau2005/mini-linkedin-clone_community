import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import axios from 'axios';
import { FaUser, FaEnvelope, FaEdit, FaSave, FaTimes, FaClock, FaUsers } from 'react-icons/fa';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    bio: user?.bio || ''
  });
  const [userPosts, setUserPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user?.id) {
      fetchUserPosts();
    }
  }, [user?.id]);

  const fetchUserPosts = async () => {
  try {
    const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/users/posts/${user.id}`);
    setUserPosts(res.data);
  } catch (error) {
    console.error('Error fetching user posts:', error);
    toast.error('Failed to load your posts');
  }
};


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setLoading(true);
    const result = await updateProfile(formData);
    if (result.success) {
      setIsEditing(false);
    }
    setLoading(false);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      bio: user?.bio || ''
    });
    setIsEditing(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const getInitials = (name) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="container">
      <div className="main-content">
        <div className="card mb-4">
          <div className="d-flex justify-between align-center mb-4">
            <h2 style={{ color: '#0077b5', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FaUser />
              My Profile
            </h2>
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="btn btn-secondary"
              >
                <FaEdit style={{ marginRight: '5px' }} />
                Edit Profile
              </button>
            ) : (
              <div className="d-flex gap-2">
                <button
                  onClick={handleSave}
                  className="btn btn-primary"
                  disabled={loading}
                >
                  <FaSave style={{ marginRight: '5px' }} />
                  {loading ? 'Saving...' : 'Save'}
                </button>
                <button
                  onClick={handleCancel}
                  className="btn btn-secondary"
                >
                  <FaTimes style={{ marginRight: '5px' }} />
                  Cancel
                </button>
              </div>
            )}
          </div>

          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <span className="avatar" style={{ width: '80px', height: '80px', fontSize: '32px', margin: '0 auto 16px' }}>
              {getInitials(user?.name)}
            </span>
            <h3 style={{ color: '#0077b5', marginBottom: '8px' }}>{user?.name}</h3>
            <p className="text-muted">{user?.email}</p>
          </div>

          <div className="row">
            <div className="col-md-6">
              <div className="form-group">
                <label style={{ fontWeight: '600', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <FaUser />
                  Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                ) : (
                  <p style={{ margin: 0, padding: '12px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
                    {user?.name}
                  </p>
                )}
              </div>
            </div>
            <div className="col-md-6">
              <div className="form-group">
                <label style={{ fontWeight: '600', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <FaEnvelope />
                  Email
                </label>
                <p style={{ margin: 0, padding: '12px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
                  {user?.email}
                </p>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label style={{ fontWeight: '600', marginBottom: '5px' }}>
              Bio
            </label>
            {isEditing ? (
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                className="form-control"
                rows="3"
                maxLength="500"
                placeholder="Tell us about yourself..."
              />
            ) : (
              <p style={{ 
                margin: 0, 
                padding: '12px', 
                backgroundColor: '#f8f9fa', 
                borderRadius: '5px',
                minHeight: '60px'
              }}>
                {user?.bio || 'No bio added yet.'}
              </p>
            )}
          </div>

          <div className="text-muted" style={{ fontSize: '14px', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <FaClock />
            Member since: {formatDate(user?.createdAt)}
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '20px', color: '#0077b5', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FaUsers />
            My Posts
          </h3>
          {Array.isArray(userPosts) && userPosts.length === 0 ? (
            <div className="card text-center">
              <p className="text-muted">You haven't created any posts yet.</p>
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

export default Profile; 