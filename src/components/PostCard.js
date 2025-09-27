import React from 'react';
import { Link } from 'react-router-dom';

function PostCard({ post }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pl-PL', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <article className="post-card">
      {post.feature_image && (
        <div className="post-image">
          <img src={post.feature_image} alt={post.title} />
        </div>
      )}
      
      <div className="post-content">
        <h2 className="post-title">
          <Link to={`/post/${post.slug}`}>
            {post.title}
          </Link>
        </h2>
        
        <div className="post-meta">
          <span className="post-date">
            📅 {formatDate(post.published_at)}
          </span>
          {post.primary_author && (
            <span className="post-author">
              👤 {post.primary_author.name}
            </span>
          )}
        </div>
        
        {post.excerpt && (
          <p className="post-excerpt">{post.excerpt}</p>
        )}
        
        <Link to={`/post/${post.slug}`} className="read-more">
          Czytaj więcej →
        </Link>
      </div>
    </article>
  );
}

export default PostCard;