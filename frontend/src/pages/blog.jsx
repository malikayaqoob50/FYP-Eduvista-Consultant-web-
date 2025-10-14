import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import '../styles/blog.css';
import blogsData from './data/blogs.json';

const Blog = () => {
  const [blogPosts, setBlogPosts] = useState([]);
  const [searchParams] = useSearchParams();
  const tagFilter = searchParams.get('tag');

  useEffect(() => {
    if (tagFilter) {
      const filtered = blogsData.filter(blog =>
        blog.tags.some(tag => tag.toLowerCase() === tagFilter.toLowerCase())
      );
      setBlogPosts(filtered);
    } else {
      setBlogPosts(blogsData);
    }
  }, [tagFilter]);

  return (
    <div className="blog-page">
      {/* Hero Section */}
      <section className="blog-hero">
        <div className="blog-hero-content">
          <h1>Our Blog</h1>
          <p>Stay updated with the latest news, tips, and insights about studying abroad</p>
        </div>
      </section>

      {/* Blog Posts Section */}
      <section className="blog-posts">
        <div className="container">
          <h2>Latest Articles</h2>
          <div className="blog-grid">
            {blogPosts.map(post => (
              <div key={post.id} className="blog-card">
                <div className="blog-image">
                  <img src={post.image} alt={post.title} />
                </div>
                <div className="blog-content">
                  <h3>{post.title}</h3>
                  <p className="blog-date">{post.date}</p>
                  <p className="blog-excerpt">{post.short_description}</p>
                  <Link to={`/blog/${post.id}`} className="read-more">Read More</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter">
        <div className="container">
          <h2>Subscribe to Our Newsletter</h2>
          <p>Get the latest updates and tips delivered to your inbox</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Enter your email" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Blog;
