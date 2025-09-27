import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

function BlogPostSimple({ post = null, error = null }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pl-PL', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (error || !post) {
    return (
      <div className="blog-post-error">
        <Helmet>
          <title>Post nie znaleziony - GhostBlog</title>
        </Helmet>
        
        <style jsx>{`
          .blog-post-error {
            max-width: 800px;
            margin: 2rem auto;
            padding: 2rem;
            text-align: center;
          }
          
          .error-message {
            background: linear-gradient(135deg, #fee2e2, #fecaca);
            border: 1px solid #fca5a5;
            border-radius: 12px;
            padding: 2rem;
            margin: 2rem 0;
          }
          
          .error-icon {
            font-size: 4rem;
            margin-bottom: 1rem;
          }
          
          .error-title {
            color: #dc2626;
            font-size: 1.5rem;
            font-weight: 600;
            margin-bottom: 1rem;
          }
          
          .error-text {
            color: #991b1b;
            font-size: 1.1rem;
            margin-bottom: 2rem;
          }
          
          .btn {
            display: inline-block;
            background: linear-gradient(135deg, #3b82f6, #1d4ed8);
            color: white;
            padding: 0.75rem 1.5rem;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 500;
            transition: all 0.3s ease;
            margin: 0 0.5rem;
          }
          
          .btn:hover {
            background: linear-gradient(135deg, #1d4ed8, #1e40af);
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
          }
          
          .btn-secondary {
            background: linear-gradient(135deg, #6b7280, #4b5563);
          }
          
          .btn-secondary:hover {
            background: linear-gradient(135deg, #4b5563, #374151);
            box-shadow: 0 4px 12px rgba(107, 114, 128, 0.4);
          }
        `}</style>
        
        <div className="error-message">
          <div className="error-icon">😕</div>
          <h1 className="error-title">Post nie został znaleziony</h1>
          <p className="error-text">
            {error || 'Przepraszamy, ale nie mogliśmy znaleźć tego postu. Może został usunięty lub adres URL jest nieprawidłowy.'}
          </p>
          <div>
            <Link to="/" className="btn">
              🏠 Strona główna
            </Link>
            <Link to="/admin" className="btn btn-secondary">
              📊 Panel administracyjny
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <article className="blog-post">
      <Helmet>
        <title>{post.title} - GhostBlog</title>
        <meta name="description" content={post.excerpt || post.title} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt || post.title} />
        <meta property="og:type" content="article" />
        {post.feature_image && (
          <meta property="og:image" content={post.feature_image} />
        )}
      </Helmet>

      <style jsx>{`
        .blog-post {
          max-width: 800px;
          margin: 0 auto;
          padding: 2rem;
          font-family: 'Georgia', serif;
          line-height: 1.7;
        }
        
        .post-header {
          text-align: center;
          margin-bottom: 3rem;
          padding-bottom: 2rem;
          border-bottom: 2px solid #e5e7eb;
        }
        
        .post-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #1f2937;
          margin-bottom: 1rem;
          line-height: 1.2;
        }
        
        .post-meta {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 1rem;
          color: #6b7280;
          font-size: 0.95rem;
          margin-bottom: 1rem;
        }
        
        .meta-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .post-excerpt {
          background: linear-gradient(135deg, #f3f4f6, #e5e7eb);
          padding: 1.5rem;
          border-radius: 12px;
          border-left: 4px solid #3b82f6;
          margin: 2rem 0;
          font-style: italic;
          font-size: 1.1rem;
          color: #374151;
        }
        
        .feature-image {
          width: 100%;
          max-height: 400px;
          object-fit: cover;
          border-radius: 12px;
          margin: 2rem 0;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }
        
        .post-content {
          font-size: 1.1rem;
          color: #374151;
          margin: 2rem 0;
        }
        
        .post-content p {
          margin-bottom: 1.5rem;
        }
        
        .post-content h1, .post-content h2, .post-content h3 {
          color: #1f2937;
          margin-top: 2rem;
          margin-bottom: 1rem;
        }
        
        .post-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin: 2rem 0;
        }
        
        .tag {
          background: linear-gradient(135deg, #ddd6fe, #c4b5fd);
          color: #5b21b6;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        
        .tag:hover {
          background: linear-gradient(135deg, #c4b5fd, #a78bfa);
          transform: translateY(-1px);
        }
        
        .post-footer {
          margin-top: 3rem;
          padding-top: 2rem;
          border-top: 2px solid #e5e7eb;
          text-align: center;
        }
        
        .btn {
          display: inline-block;
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
          color: white;
          padding: 0.75rem 1.5rem;
          text-decoration: none;
          border-radius: 8px;
          font-weight: 500;
          transition: all 0.3s ease;
          margin: 0 0.5rem;
        }
        
        .btn:hover {
          background: linear-gradient(135deg, #1d4ed8, #1e40af);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
        }
        
        .btn-secondary {
          background: linear-gradient(135deg, #6b7280, #4b5563);
        }
        
        .btn-secondary:hover {
          background: linear-gradient(135deg, #4b5563, #374151);
          box-shadow: 0 4px 12px rgba(107, 114, 128, 0.4);
        }

        .btn-edit {
          background: linear-gradient(135deg, #10b981, #059669);
        }

        .btn-edit:hover {
          background: linear-gradient(135deg, #059669, #047857);
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4);
        }

        .footer-actions {
          margin-bottom: 1rem;
        }

        .footer-admin-actions {
          padding-top: 1rem;
          border-top: 1px solid #e5e7eb;
        }
        
        @media (max-width: 768px) {
          .blog-post {
            padding: 1rem;
          }
          
          .post-title {
            font-size: 2rem;
          }
          
          .post-meta {
            flex-direction: column;
            gap: 0.5rem;
          }
        }
      `}</style>

      <header className="post-header">
        <h1 className="post-title">{post.title}</h1>
        
        <div className="post-meta">
          <span className="meta-item">
            📅 {formatDate(post.published_at || post.created_at)}
          </span>
          
          {post.authors && post.authors[0] && (
            <span className="meta-item">
              👤 {post.authors[0].name}
            </span>
          )}
          
          <span className="meta-item">
            📖 Status: {post.status === 'published' ? 'Opublikowany' : 'Szkic'}
          </span>
        </div>
        
        {post.custom_excerpt && (
          <div className="post-excerpt">
            <p><em>Streszczenie:</em></p>
            <p>{post.custom_excerpt}</p>
          </div>
        )}
      </header>

      {post.feature_image && (
        <img 
          src={post.feature_image} 
          alt={post.title}
          className="feature-image"
        />
      )}

      <div className="post-content">
        {post.html ? (
          <div dangerouslySetInnerHTML={{ __html: post.html }} />
        ) : post.content ? (
          <div>
            {post.content.split('\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        ) : post.excerpt ? (
          <div>
            <p><em>Podgląd:</em></p>
            <p>{post.excerpt}</p>
            <p><small>💡 Pełna treść postu nie jest dostępna w tym formacie. Sprawdź ustawienia Ghost CMS.</small></p>
          </div>
        ) : (
          <p>Brak treści do wyświetlenia.</p>
        )}
      </div>

      {post.tags && post.tags.length > 0 && (
        <div className="post-tags">
          <strong>Tagi: </strong>
          {post.tags.map((tag) => (
            <span key={tag.id || tag.slug} className="tag">
              #{tag.name}
            </span>
          ))}
        </div>
      )}

      <footer className="post-footer">
        <div className="footer-actions">
          <Link to="/" className="btn">
            ← Powrót do strony głównej
          </Link>
          <Link to="/admin" className="btn btn-secondary">
            📊 Panel administracyjny
          </Link>
        </div>
        
        <div className="footer-admin-actions">
          <Link to={`/admin/edit/${post.id}`} className="btn btn-edit">
            ✏️ Edytuj post
          </Link>
        </div>
      </footer>
    </article>
  );
}

export default BlogPostSimple;