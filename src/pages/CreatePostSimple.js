import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

function CreatePostSimple() {
  return (
    <div className="create-post-simple">
      <Helmet>
        <title>Utwórz nowy post - GhostBlog</title>
        <meta name="description" content="Utwórz nowy post na blogu" />
      </Helmet>

      <style jsx>{`
        .create-post-simple {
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
        
        .form-input, .form-textarea, .form-select {
          width: 100%;
          padding: 0.875rem 1rem;
          border: 2px solid #d1d5db;
          border-radius: 8px;
          font-size: 1rem;
          transition: all 0.3s ease;
          background: white;
        }
        
        .form-input:focus, .form-textarea:focus, .form-select:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }
        
        .form-textarea {
          min-height: 200px;
          resize: vertical;
          font-family: inherit;
        }
        
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        
        .form-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin-top: 2rem;
        }
        
        .btn {
          display: inline-block;
          padding: 0.875rem 2rem;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          font-size: 1rem;
          text-decoration: none;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
          min-width: 140px;
        }
        
        .btn-primary {
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
          color: white;
        }
        
        .btn-primary:hover {
          background: linear-gradient(135deg, #1d4ed8, #1e40af);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
        }
        
        .btn-secondary {
          background: linear-gradient(135deg, #6b7280, #4b5563);
          color: white;
        }
        
        .btn-secondary:hover {
          background: linear-gradient(135deg, #4b5563, #374151);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(107, 114, 128, 0.4);
        }
        
        .btn-draft {
          background: linear-gradient(135deg, #f59e0b, #d97706);
          color: white;
        }
        
        .btn-draft:hover {
          background: linear-gradient(135deg, #d97706, #b45309);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(245, 158, 11, 0.4);
        }
        
        .form-help {
          font-size: 0.875rem;
          color: #6b7280;
          margin-top: 0.5rem;
        }
        
        @media (max-width: 768px) {
          .create-post-simple {
            padding: 1rem;
          }
          
          .page-title {
            font-size: 2rem;
          }
          
          .form-row {
            grid-template-columns: 1fr;
          }
          
          .form-actions {
            flex-direction: column;
          }
        }
      `}</style>

      <header className="page-header">
        <h1 className="page-title">✍️ Utwórz nowy post</h1>
        <p className="page-subtitle">
          Napisz nowy wpis na swojego bloga i opublikuj go dla czytelników
        </p>
      </header>

      <div className="form-container">
        <form action="/admin/create-post" method="POST">
          <div className="form-group">
            <label htmlFor="title" className="form-label">
              📝 Tytuł postu *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              className="form-input"
              placeholder="Wprowadź tytuł postu..."
              required
            />
            <p className="form-help">
              Tytuł będzie widoczny jako nagłówek twojego wpisu
            </p>
          </div>

          <div className="form-group">
            <label htmlFor="excerpt" className="form-label">
              📄 Krótki opis (excerpt)
            </label>
            <input
              type="text"
              id="excerpt"
              name="excerpt"
              className="form-input"
              placeholder="Krótki opis postu dla czytelników..."
            />
            <p className="form-help">
              Opcjonalny krótki opis, który pojawi się na liście postów
            </p>
          </div>

          <div className="form-group">
            <label htmlFor="content" className="form-label">
              ✏️ Treść postu *
            </label>
            <textarea
              id="content"
              name="content"
              className="form-textarea"
              placeholder="Napisz treść swojego postu..."
              required
            ></textarea>
            <p className="form-help">
              Główna treść twojego wpisu
            </p>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">
                ℹ️ Status publikacji
              </label>
              <p className="form-help">
                Wybierz "Opublikuj" aby post był widoczny dla czytelników,<br/>
                lub "Zapisz jako szkic" aby zachować jako wersję roboczą.
              </p>
            </div>

            <div className="form-group">
              <label htmlFor="featured" className="form-label">
                ⭐ Post wyróżniony
              </label>
              <select id="featured" name="featured" className="form-select">
                <option value="">Nie</option>
                <option value="on">Tak</option>
              </select>
              <p className="form-help">
                Wyróżnione posty mogą być pokazane na górze
              </p>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" value="published" name="submitAction" className="btn btn-primary">
              ✅ Opublikuj
            </button>
            <button type="submit" value="draft" name="submitAction" className="btn btn-draft">
              📝 Zapisz jako szkic  
            </button>
            <Link to="/admin" className="btn btn-secondary">
              ❌ Anuluj
            </Link>
          </div>
        </form>
      </div>

      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <Link to="/admin" className="btn btn-secondary">
          ← Wróć do panelu
        </Link>
      </div>
    </div>
  );
}

export default CreatePostSimple;