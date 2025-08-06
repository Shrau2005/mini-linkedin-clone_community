import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import axios from 'axios';
import { FaEdit, FaHeart, FaComment, FaTrash, FaUser, FaClock, FaUsers, FaConnectdevelop } from 'react-icons/fa';

const Home = () => {
  const { isAuthenticated, user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState('');
  const [loading, setLoading] = useState(false);
  const [commentText, setCommentText] = useState({});
  const [suggestedUsers, setSuggestedUsers] = useState([]);

  useEffect(() => {
    fetchPosts();
    if (isAuthenticated) {
      fetchSuggestedUsers();
    }
  }, [isAuthenticated]);

  const fetchPosts = async () => {
  try {
    const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/posts`);
    console.log("Fetched posts:", res.data);

    // ✅ FIX: Ensure posts is always an array
    const postsData = Array.isArray(res.data.posts) ? res.data.posts : [];
    setPosts(postsData);
  } catch (error) {
    console.error('Error fetching posts:', error);
    toast.error('Failed to load posts');
    setPosts([]); // fallback to empty array on error
  }
};






  const fetchSuggestedUsers = async () => {
    try {
      const res = await axios.get('/api/users');
      const filteredUsers = res.data.filter(u => u._id !== user?.id).slice(0, 5);
      setSuggestedUsers(filteredUsers);
    } catch (error) {
      console.error('Error fetching suggested users:', error);
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    setLoading(true);
    try {
      const res = await axios.post('/api/posts', { content: newPost });
      setPosts([res.data, ...posts]);
      setNewPost('');
      toast.success('Post created successfully!');
    } catch (error) {
      console.error('Error creating post:', error);
      toast.error('Failed to create post');
    }
    setLoading(false);
  };

  const handleLike = async (postId) => {
    try {
      await axios.put(`/api/posts/like/${postId}`);
      fetchPosts(); // Refresh posts to get updated likes
    } catch (error) {
      console.error('Error liking post:', error);
      toast.error('Failed to like post');
    }
  };

  const handleComment = async (postId) => {
    const text = commentText[postId];
    if (!text || !text.trim()) return;

    try {
      await axios.post(`/api/posts/comment/${postId}`, { text });
      setCommentText({ ...commentText, [postId]: '' });
      fetchPosts(); // Refresh posts to get updated comments
      toast.success('Comment added successfully!');
    } catch (error) {
      console.error('Error adding comment:', error);
      toast.error('Failed to add comment');
    }
  };

  const handleDeletePost = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;

    try {
      await axios.delete(`/api/posts/${postId}`);
      setPosts(posts.filter(post => post._id !== postId));
      toast.success('Post deleted successfully!');
    } catch (error) {
      console.error('Error deleting post:', error);
      toast.error('Failed to delete post');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
    return date.toLocaleDateString();
  };

  const getInitials = (name) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="container">
      <div className="main-content">
        {isAuthenticated && (
          <div className="card mb-4">
            <h3 style={{ marginBottom: '15px', color: '#0077b5', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FaEdit />
              Create a Post
            </h3>
            <form onSubmit={handleCreatePost}>
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                className="form-control"
                placeholder="What's on your mind?"
                rows="3"
                maxLength="1000"
                style={{ marginBottom: '15px', resize: 'none' }}
              />
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading || !newPost.trim()}
              >
                {loading ? 'Posting...' : 'Post'}
              </button>
            </form>
          </div>
        )}

        <div>
          <h2 style={{ marginBottom: '20px', color: '#0077b5', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FaUsers />
            Recent Posts
          </h2>
          {Array.isArray(posts) && posts.length === 0 ? (
            <div className="card text-center">
              <p className="text-muted">No posts yet. Be the first to share something!</p>
            </div>
          ) : (
            (Array.isArray(posts) ? posts : []).map(post => (
              <div key={post._id} className="card mb-3">
                <div className="d-flex justify-between align-center mb-3">
                  <div className="d-flex align-center gap-2">
                    <span className="avatar">{getInitials(post.author?.name)}</span>
                    <div>
                      <strong style={{ fontSize: '16px' }}>{post.author?.name}</strong>
                      <div className="text-muted" style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <FaClock />
                        {formatDate(post.createdAt)}
                      </div>
                    </div>
                  </div>
                  {isAuthenticated && user?.id === post.author?._id && (
                    <button
                      onClick={() => handleDeletePost(post._id)}
                      className="btn btn-danger"
                      style={{ padding: '5px 10px', fontSize: '12px' }}
                    >
                      <FaTrash />
                    </button>
                  )}
                </div>

                <p style={{ marginBottom: '15px', lineHeight: '1.6', fontSize: '15px' }}>
                  {post.content}
                </p>

                <div className="d-flex justify-between align-center">
                  <div className="d-flex gap-3">
                    <button
                      onClick={() => handleLike(post._id)}
                      className="btn btn-secondary"
                      style={{ 
                        padding: '8px 12px', 
                        fontSize: '12px',
                        backgroundColor: post.likes?.includes(user?.id) ? '#0077b5' : 'transparent',
                        color: post.likes?.includes(user?.id) ? 'white' : '#0077b5',
                        borderColor: post.likes?.includes(user?.id) ? '#0077b5' : '#0077b5'
                      }}
                    >
                      <FaHeart style={{ marginRight: '4px' }} />
                      {post.likes?.length || 0} Likes
                    </button>
                    <span className="text-muted" style={{ fontSize: '12px', alignSelf: 'center' }}>
                      {post.comments?.length || 0} Comments
                    </span>
                  </div>
                </div>

                {/* Comments Section */}
                {Array.isArray(post.comments) && post.comments.length > 0 && (
                  <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #eee' }}>
                    <h6 style={{ marginBottom: '10px', color: '#0077b5' }}>Comments</h6>
                    {(Array.isArray(post.comments) ? post.comments : []).map(comment => (
                      <div key={comment._id} style={{ marginBottom: '10px', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
                        <div className="d-flex align-center gap-2 mb-2">
                          <span className="avatar" style={{ width: 24, height: 24, fontSize: '10px' }}>{getInitials(comment.user?.name)}</span>
                          <strong style={{ fontSize: '14px' }}>{comment.user?.name}</strong>
                          <span className="text-muted" style={{ fontSize: '12px' }}>
                            {formatDate(comment.createdAt)}
                          </span>
                        </div>
                        <p style={{ margin: 0, fontSize: '14px' }}>{comment.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add Comment */}
                {isAuthenticated && (
                  <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #eee' }}>
                    <div className="d-flex gap-2">
                      <input
                        type="text"
                        value={commentText[post._id] || ''}
                        onChange={(e) => setCommentText({ ...commentText, [post._id]: e.target.value })}
                        className="form-control"
                        placeholder="Add a comment..."
                        style={{ flex: 1 }}
                      />
                      <button
                        onClick={() => handleComment(post._id)}
                        className="btn btn-primary"
                        disabled={!commentText[post._id]?.trim()}
                      >
                        <FaComment />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* People You May Know Sidebar */}
      {isAuthenticated && (
        <div className="sidebar">
          <h3 style={{ color: '#0077b5', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FaConnectdevelop />
            People You May Know
          </h3>
          {Array.isArray(suggestedUsers) && suggestedUsers.length === 0 ? (
            <p className="text-muted" style={{ fontSize: '14px' }}>No suggestions available</p>
          ) : (
            (Array.isArray(suggestedUsers) ? suggestedUsers : []).map(suggestedUser => (
              <div key={suggestedUser._id} style={{ 
                padding: '12px', 
                border: '1px solid #e0e0e0', 
                borderRadius: '8px',
                background: 'rgba(255, 255, 255, 0.7)'
              }}>
                <div className="d-flex align-center gap-2 mb-2">
                  <span className="avatar" style={{ width: 36, height: 36, fontSize: '14px' }}>
                    {getInitials(suggestedUser.name)}
                  </span>
                  <div>
                    <strong style={{ fontSize: '14px' }}>{suggestedUser.name}</strong>
                    <div className="text-muted" style={{ fontSize: '12px' }}>{suggestedUser.email}</div>
                  </div>
                </div>
                <button className="btn btn-primary" style={{ width: '100%', fontSize: '12px', padding: '6px 12px' }}>
                  Connect
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Home; 