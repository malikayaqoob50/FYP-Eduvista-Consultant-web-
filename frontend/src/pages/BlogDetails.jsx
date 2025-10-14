import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import '../styles/blog.css';
import blogsData from './data/blogs.json';

const BlogDetails = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(0);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [showComments, setShowComments] = useState(false);

  useEffect(() => {
    const foundBlog = blogsData.find(b => b.id === parseInt(id));
    setBlog(foundBlog);
  }, [id]);

  const handleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: blog.title,
          text: blog.short_description,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {

      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      setComments([...comments, { id: Date.now(), text: newComment, date: new Date().toLocaleDateString() }]);
      setNewComment('');
    }
  };

  if (!blog) {
    return <div className="container">Blog not found</div>;
  }

  return (
    <div className="blog-page">
      {/* Hero Section */}
      <section className="blog-hero">
        <div className="blog-hero-content">
          <h1>{blog.title}</h1>
          <p>By {blog.author} | {blog.date}</p>
        </div>
      </section>

      {/* Blog Content Section */}
      <section className="blog-posts">
        <div className="container">
          <div className="blog-detail-card">
            <div className="blog-image">
              <img src={blog.image} alt={blog.title} />
            </div>
            <div className="blog-content">
              <p className="blog-excerpt">{blog.short_description}</p>
              <div className="blog-full-content">
                <p>{blog.content}</p>
              </div>
              <div className="blog-tags">
                {blog.tags.map(tag => (
                  <Link key={tag} to={`/blog?tag=${encodeURIComponent(tag)}`} className="tag-link">
                    <span className="tag">{tag}</span>
                  </Link>
                ))}
              </div>

              <div className="blog-actions">
                <button className={`action-btn like-btn ${liked ? 'liked' : ''}`} onClick={handleLike}>
                  <i className="fas fa-heart"></i> Like ({likes})
                </button>
                <button className="action-btn share-btn" onClick={handleShare}>
                  <i className="fas fa-share-alt"></i> Share
                </button>
                <button className="action-btn comment-btn" onClick={() => setShowComments(!showComments)}>
                  <i className="fas fa-comment"></i> Comment ({comments.length})
                </button>
              </div>

              {showComments && (
                <div className="comments-section">
                  <h3>Comments</h3>
                  <form onSubmit={handleCommentSubmit} className="comment-form">
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Add a comment..."
                      required
                    ></textarea>
                    <button type="submit">Post Comment</button>
                  </form>
                  <div className="comments-list">
                    {comments.map(comment => (
                      <div key={comment.id} className="comment">
                        <p>{comment.text}</p>
                        <small>{comment.date}</small>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogDetails;
