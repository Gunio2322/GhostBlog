import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

function EditPostSimple({ post = null, error = null }) {
  if (error || !post) {
    return (
      <div className="edit-post-error">
        <Helmet>
          <title>Błąd edycji - GhostBlog</title>
        </Helmet>
        
        <style jsx>{`
          .edit-post-error {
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
          
          .btn {
            display: inline-block;
            padding: 0.75rem 1.5rem;
            margin: 0.5rem;
            background: linear-gradient(135deg, #3b82f6, #2563eb);
            color: white;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 500;
            transition: all 0.3s ease;
          }
          
          .btn:hover {
            background: linear-gradient(135deg, #1d4ed8, #1e40af);
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
          }
        `}</style>
        
        <div className="error-message">
          <div className="error-icon">⚠️</div>
          <h1 className="error-title">Nie można edytować postu</h1>
          <p>
            {error || 'Post nie został znaleziony lub występuje problem z ładowaniem danych.'}
          </p>
          <div>
            <Link to="/" className="btn">🏠 Strona główna</Link>
            <Link to="/admin" className="btn">📊 Panel administracyjny</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="edit-post-simple">
      <Helmet>
        <title>Edytuj: {post.title} - GhostBlog</title>
        <meta name="description" content={`Edytuj post: ${post.title}`} />
      </Helmet>

      <style jsx>{`
        .edit-post-simple {
          max-width: 800px;
          margin: 0 auto;
          padding: 2rem;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        .page-header {
          text-align: center;
          margin-bottom: 3rem;
          padding-bottom: 2rem;
          border-bottom: 2px solid #e5e7eb;
        }
        
        .page-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #1f2937;
          margin-bottom: 1rem;
        }
        
        .page-subtitle {
          color: #6b7280;
          font-size: 1.1rem;
        }
        
        .form-container {
          background: linear-gradient(135deg, #f8fafc, #f1f5f9);
          border-radius: 16px;
          padding: 2rem;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          border: 1px solid #e2e8f0;
        }
        
        .form-group {
          margin-bottom: 2rem;
        }
        
        .form-label {
          display: block;
          font-weight: 600;
          color: #374151;
          margin-bottom: 0.5rem;
          font-size: 1rem;
        }
        
        .form-input, .form-textarea {
          width: 100%;
          padding: 0.875rem;
          border: 2px solid #d1d5db;
          border-radius: 8px;
          font-size: 1rem;
          transition: all 0.3s ease;
          background: white;
          box-sizing: border-box;
        }
        
        .form-input:focus, .form-textarea:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }
        
        .form-textarea {
          min-height: 120px;
          resize: vertical;
          font-family: inherit;
        }
        
        .form-checkbox-group {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .form-checkbox {
          width: 18px;
          height: 18px;
          accent-color: #3b82f6;
        }
        
        .form-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin-top: 2rem;
          flex-wrap: wrap;
        }
        
        .btn {
          padding: 0.875rem 2rem;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-block;
          text-align: center;
          min-width: 140px;
        }
        
        .btn-primary {
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
        }
        
        .btn-primary:hover {
          background: linear-gradient(135deg, #059669, #047857);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4);
        }
        
        .btn-secondary {
          background: linear-gradient(135deg, #f59e0b, #d97706);
          color: white;
        }
        
        .btn-secondary:hover {
          background: linear-gradient(135deg, #d97706, #b45309);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(245, 158, 11, 0.4);
        }
        
        .btn-danger {
          background: linear-gradient(135deg, #ef4444, #dc2626);
          color: white;
        }
        
        .btn-danger:hover {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(239, 68, 68, 0.4);
        }
        
        .btn-neutral {
          background: linear-gradient(135deg, #6b7280, #4b5563);
          color: white;
        }
        
        .btn-neutral:hover {
          background: linear-gradient(135deg, #4b5563, #374151);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(107, 114, 128, 0.4);
        }

        .post-info {
          background: linear-gradient(135deg, #dbeafe, #bfdbfe);
          border: 1px solid #93c5fd;
          border-radius: 8px;
          padding: 1rem;
          margin-bottom: 2rem;
        }

        .post-info-title {
          font-weight: 600;
          color: #1e40af;
          margin-bottom: 0.5rem;
        }

        .post-info-meta {
          font-size: 0.9rem;
          color: #1e40af;
        }
        
        @media (max-width: 768px) {
          .edit-post-simple {
            padding: 1rem;
          }
          
          .page-title {
            font-size: 2rem;
          }
          
          .form-actions {
            flex-direction: column;
          }
          
          .btn {
            width: 100%;
          }
        }
      `}</style>

      <header className="page-header">
        <h1 className="page-title">✏️ Edytuj post</h1>
        <p className="page-subtitle">Modyfikuj treść i ustawienia swojego postu</p>
      </header>

      <div className="post-info">
        <div className="post-info-title">📄 Edytujesz post: "{post.title}"</div>
        <div className="post-info-meta">
          ID: {post.id} | Status: {post.status} | 
          Utworzony: {new Date(post.created_at).toLocaleDateString('pl-PL')} |
          Ostatnia aktualizacja: {new Date(post.updated_at).toLocaleDateString('pl-PL')}
        </div>
      </div>

      <div className="form-container">
        <form method="POST" action={`/admin/edit-post/${post.id}`}>
          <div className="form-group">
            <label htmlFor="title" className="form-label">
              📝 Tytuł postu *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              className="form-input"
              defaultValue={post.title}
              required
              placeholder="Wpisz tytuł swojego postu..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="excerpt" className="form-label">
              📄 Streszczenie
            </label>
            <textarea
              id="excerpt"
              name="excerpt"
              className="form-textarea"
              defaultValue={post.excerpt || ''}
              placeholder="Krótkie streszczenie postu (opcjonalne)..."
              rows={3}
            />
          </div>

          <div className="form-group">
            <label htmlFor="content" className="form-label">
              ✍️ Treść postu *
            </label>
            <textarea
              id="content"
              name="content"
              className="form-textarea"
              defaultValue={post.plaintext || post.excerpt || ''}
              required
              placeholder="Napisz treść swojego postu..."
              rows={12}
            />
          </div>

          <div className="form-group">
            <div className="form-checkbox-group">
              <input
                type="checkbox"
                id="featured"
                name="featured"
                className="form-checkbox"
                defaultChecked={post.featured || false}
              />
              <label htmlFor="featured" className="form-label">
                ⭐ Post wyróżniony
              </label>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" name="submitAction" value="published" className="btn btn-primary">
              ✅ Zapisz i opublikuj
            </button>
            
            <button type="submit" name="submitAction" value="draft" className="btn btn-secondary">
              💾 Zapisz jako szkic
            </button>
            
            <Link to={`/post/${post.slug}`} className="btn btn-neutral">
              👁️ Podgląd postu
            </Link>
            
            <Link to="/" className="btn btn-neutral">
              🏠 Anuluj
            </Link>
          </div>
        </form>

        <div className="form-actions" style={{marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #e5e7eb'}}>
          <form method="POST" action={`/admin/delete-post/${post.id}`} onSubmit="return confirm('Czy na pewno chcesz usunąć ten post? Ta operacja jest nieodwracalna!')">
            <button type="submit" className="btn btn-danger">
              🗑️ Usuń post
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditPostSimple;