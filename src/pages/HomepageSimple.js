import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

function HomepageSimple({ posts = [] }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pl-PL', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="homepage">
      <Helmet>
        <title>GhostBlog - Najnowsze posty</title>
        <meta name="description" content="Najnowsze posty na blogu GhostBlog. React SSR z Ghost CMS." />
      </Helmet>

      <style jsx>{`
        .homepage {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        .hero {
          text-align: center;
          margin-bottom: 4rem;
          padding: 3rem 2rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 16px;
          color: white;
        }
        
        .hero h1 {
          font-size: 3rem;
          font-weight: 700;
          margin-bottom: 1rem;
          text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }
        
        .hero p {
          font-size: 1.2rem;
          margin-bottom: 2rem;
          opacity: 0.9;
        }
        
        .hero-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        
        .btn {
          display: inline-block;
          padding: 0.875rem 2rem;
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
          color: white;
          text-decoration: none;
          border-radius: 8px;
          font-weight: 600;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
        }
        
        .btn:hover {
          background: linear-gradient(135deg, #1d4ed8, #1e40af);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
        }

        .btn-secondary {
          background: linear-gradient(135deg, #10b981, #059669);
        }

        .btn-secondary:hover {
          background: linear-gradient(135deg, #059669, #047857);
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4);
        }
        
        .content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 3rem;
          margin-top: 2rem;
        }
        
        .posts-section h2 {
          font-size: 2rem;
          color: #1f2937;
          margin-bottom: 2rem;
          border-bottom: 3px solid #3b82f6;
          padding-bottom: 0.5rem;
        }
        
        .post-list {
          display: grid;
          gap: 2rem;
        }
        
        .post-card {
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          border: 1px solid #e5e7eb;
          overflow: hidden;
          transition: all 0.3s ease;
        }
        
        .post-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
        }
        
        .post-header {
          padding: 1.5rem 1.5rem 1rem;
        }
        
        .post-title {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }
        
        .post-title a {
          color: #1f2937;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .post-title a:hover {
          color: #3b82f6;
        }
        
        .post-meta {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-size: 0.9rem;
          color: #6b7280;
          margin-bottom: 1rem;
        }
        
        .post-excerpt {
          padding: 0 1.5rem;
          color: #4b5563;
          line-height: 1.6;
        }
        
        .post-footer {
          padding: 1rem 1.5rem;
          background: #f9fafb;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid #e5e7eb;
        }
        
        .read-more {
          color: #3b82f6;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s ease;
        }
        
        .read-more:hover {
          color: #1d4ed8;
        }

        .post-actions {
          display: flex;
          gap: 0.5rem;
        }

        .btn-small {
          padding: 0.375rem 0.75rem;
          font-size: 0.875rem;
          border-radius: 6px;
        }

        .btn-edit {
          background: linear-gradient(135deg, #10b981, #059669);
        }

        .btn-edit:hover {
          background: linear-gradient(135deg, #059669, #047857);
          box-shadow: 0 2px 8px rgba(16, 185, 129, 0.4);
        }

        .btn-delete {
          background: linear-gradient(135deg, #ef4444, #dc2626);
        }

        .btn-delete:hover {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          box-shadow: 0 2px 8px rgba(239, 68, 68, 0.4);
        }
        
        .sidebar {
          background: #f9fafb;
          border-radius: 12px;
          padding: 2rem;
          height: fit-content;
          border: 1px solid #e5e7eb;
        }
        
        .widget {
          margin-bottom: 2rem;
        }
        
        .widget:last-child {
          margin-bottom: 0;
        }
        
        .widget h4 {
          font-size: 1.25rem;
          color: #1f2937;
          margin-bottom: 1rem;
        }
        
        .widget ul {
          list-style: none;
          padding: 0;
        }
        
        .widget li {
          margin-bottom: 0.5rem;
        }
        
        .widget a {
          color: #3b82f6;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .widget a:hover {
          color: #1d4ed8;
        }
        
        .no-posts {
          text-align: center;
          padding: 3rem;
          background: #f3f4f6;
          border-radius: 12px;
          color: #6b7280;
        }
        
        @media (max-width: 768px) {
          .content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          
          .hero h1 {
            font-size: 2rem;
          }
          
          .hero-actions {
            flex-direction: column;
            align-items: center;
          }
          
          .post-footer {
            flex-direction: column;
            gap: 1rem;
            align-items: flex-start;
          }
        }
      `}</style>

      <header className="hero">
        <h1>🚀 GhostBlog</h1>
        <p>Blog stworzony z React SSR i Ghost CMS</p>
        <div className="hero-actions">
          <Link to="/admin" className="btn">📊 Panel administratora</Link>
          <Link to="/admin/create" className="btn btn-secondary">✍️ Napisz post</Link>
        </div>
      </header>

      <main className="content">
        <section className="posts-section">
          <h2>📚 Najnowsze posty</h2>
          
          {posts.length === 0 ? (
            <div className="no-posts">
              <h3>Brak postów</h3>
              <p>Nie znaleziono żadnych opublikowanych postów. <Link to="/admin/create">Stwórz pierwszy post!</Link></p>
            </div>
          ) : (
            <div className="post-list">
              {posts.map(post => (
                <article key={post.id} className="post-card">
                  <header className="post-header">
                    <h3 className="post-title">
                      <Link to={`/post/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <div className="post-meta">
                      <span>📅 {formatDate(post.published_at || post.created_at)}</span>
                      {post.authors && post.authors[0] && (
                        <span>👤 {post.authors[0].name}</span>
                      )}
                      {post.tags && post.tags[0] && (
                        <span>🏷️ {post.tags[0].name}</span>
                      )}
                    </div>
                  </header>
                  
                  <div className="post-excerpt">
                    <p>{post.excerpt || 'Brak opisu postu.'}</p>
                  </div>
                  
                  <footer className="post-footer">
                    <Link to={`/post/${post.slug}`} className="read-more">
                      Czytaj dalej →
                    </Link>
                    <div className="post-actions">
                      <Link to={`/admin/edit/${post.id}`} className="btn btn-edit btn-small">
                        ✏️ Edytuj
                      </Link>
                    </div>
                  </footer>
                </article>
              ))}
            </div>
          )}
        </section>

        <aside className="sidebar">
          <div className="widget">
            <h4>📈 Statystyki</h4>
            <p>Posty: {posts.length}</p>
            <p>Status: ✅ Działający</p>
          </div>
          
          <div className="widget">
            <h4>🔗 Linki</h4>
            <ul>
              <li><a href="http://localhost:2368/ghost/" target="_blank" rel="noopener noreferrer">Ghost Admin</a></li>
              <li><Link to="/admin">Dashboard</Link></li>
              <li><Link to="/admin/create">Nowy post</Link></li>
            </ul>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default HomepageSimple;
