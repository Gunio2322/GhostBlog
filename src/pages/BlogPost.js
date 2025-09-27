import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';

// import { ghostService } from '../services/ghostService.js'; // Używamy API

function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadPost();
  }, [slug]);

  const loadPost = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/posts/${slug}`);
      if (!response.ok) {
        throw new Error('Post nie znaleziony');
      }
      const postData = await response.json();
      setPost(postData);
    } catch (err) {
      setError('Post nie został znaleziony.');
      console.error('Błąd ładowania postu:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pl-PL', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Ładowanie postu...</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="error">
        <h2>⚠️ Post nie znaleziony</h2>
        <p>{error}</p>
        <button onClick={() => navigate('/')} className="back-button">
          ← Powrót do strony głównej
        </button>
      </div>
    );
  }

  return (
    <article className="blog-post">
      <Helmet>
        <title>{post.title} - GhostBlog</title>
        <meta name="description" content={post.excerpt || `Przeczytaj post: ${post.title}`} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt || `Przeczytaj post: ${post.title}`} />
        <meta property="og:type" content="article" />
        {post.feature_image && (
          <meta property="og:image" content={post.feature_image} />
        )}
        <meta property="article:published_time" content={post.published_at} />
        <meta property="article:modified_time" content={post.updated_at} />
        {post.primary_author && (
          <meta property="article:author" content={post.primary_author.name} />
        )}
      </Helmet>

      <header className="post-header">
        <button onClick={() => navigate('/')} className="back-button">
          ← Powrót do strony głównej
        </button>
        
        <h1 className="post-title">{post.title}</h1>
        
        <div className="post-meta">
          <div className="post-date">
            📅 Opublikowano: {formatDate(post.published_at)}
          </div>
          
          {post.primary_author && (
            <div className="post-author">
              👤 Autor: {post.primary_author.name}
            </div>
          )}
          
          {post.updated_at !== post.published_at && (
            <div className="post-updated">
              ✏️ Zaktualizowano: {formatDate(post.updated_at)}
            </div>
          )}
          
          <div className="reading-time">
            ⏱️ Czas czytania: {post.reading_time || 'N/A'} min
          </div>
        </div>

        {post.feature_image && (
          <div className="post-feature-image">
            <img src={post.feature_image} alt={post.title} />
          </div>
        )}
      </header>

      <div className="post-content">
        {post.excerpt && (
          <div className="post-excerpt">
            <strong>{post.excerpt}</strong>
          </div>
        )}
        
        <div 
          className="post-html"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
      </div>

      {post.tags && post.tags.length > 0 && (
        <footer className="post-footer">
          <div className="post-tags">
            <span className="tags-label">🏷️ Tagi:</span>
            {post.tags.map(tag => (
              <span key={tag.id} className="tag">
                {tag.name}
              </span>
            ))}
          </div>
        </footer>
      )}
    </article>
  );
}

export default BlogPost;