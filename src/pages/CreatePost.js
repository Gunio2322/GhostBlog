import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';

// import { ghostService } from '../services/ghostService.js'; // Nie potrzebujemy już tego

function CreatePost() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    excerpt: '',
    status: 'draft',
    featured: false,
    feature_image: '',
    tags: []
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleTagsChange = (e) => {
    const tagsString = e.target.value;
    const tagsArray = tagsString.split(',').map(tag => ({
      name: tag.trim()
    })).filter(tag => tag.name);
    
    setFormData(prev => ({
      ...prev,
      tags: tagsArray
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      setError('Tytuł jest wymagany');
      return;
    }
    
    if (!formData.content.trim()) {
      setError('Treść jest wymagana');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      console.log('🚀 Wysyłanie danych do API:', formData);
      
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Błąd serwera');
      }
      
      const newPost = await response.json();
      console.log('✅ Post utworzony:', newPost);
      setSuccess(true);
      
      setTimeout(() => {
        navigate('/admin');
      }, 2000);
      
    } catch (err) {
      console.error('❌ Błąd tworzenia postu:', err);
      setError('Błąd tworzenia postu: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (window.confirm('Czy na pewno chcesz anulować? Niezapisane zmiany zostaną utracone.')) {
      navigate('/admin');
    }
  };

  if (success) {
    return (
      <div className="success-page">
        <div className="success-message">
          <h2>✅ Post został utworzony!</h2>
          <p>Przekierowywanie do dashboardu...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="create-post">
      <Helmet>
        <title>Nowy post - GhostBlog</title>
        <meta name="description" content="Utwórz nowy post" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <header className="page-header">
        <h1>✍️ Nowy post</h1>
        <button onClick={handleCancel} className="cancel-button">
          ← Anuluj
        </button>
      </header>

      {error && (
        <div className="error-message">
          ⚠️ {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="post-form">
        <div className="form-group">
          <label htmlFor="title">Tytuł *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="Wprowadź tytuł postu"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="excerpt">Excerpt (krótki opis)</label>
          <textarea
            id="excerpt"
            name="excerpt"
            value={formData.excerpt}
            onChange={handleInputChange}
            placeholder="Krótki opis postu (opcjonalny)"
            rows="3"
          />
        </div>

        <div className="form-group">
          <label htmlFor="feature_image">URL obrazka wyróżniającego</label>
          <input
            type="url"
            id="feature_image"
            name="feature_image"
            value={formData.feature_image}
            onChange={handleInputChange}
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Treść *</label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleInputChange}
            placeholder="Wprowadź treść postu (HTML dozwolony)"
            rows="15"
            required
          />
          <small>Możesz używać HTML do formatowania tekstu</small>
        </div>

        <div className="form-group">
          <label htmlFor="tags">Tagi</label>
          <input
            type="text"
            id="tags"
            name="tags"
            onChange={handleTagsChange}
            placeholder="tag1, tag2, tag3"
          />
          <small>Oddziel tagi przecinkami</small>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleInputChange}
            >
              <option value="draft">Szkic</option>
              <option value="published">Opublikowany</option>
            </select>
          </div>

          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="featured"
                checked={formData.featured}
                onChange={handleInputChange}
              />
              <span>Wyróżniony post</span>
            </label>
          </div>
        </div>

        <div className="form-actions">
          <button 
            type="button" 
            onClick={handleCancel}
            className="cancel-button"
            disabled={loading}
          >
            Anuluj
          </button>
          <button 
            type="submit" 
            className="submit-button"
            disabled={loading}
          >
            {loading ? 'Tworzenie...' : 'Utwórz post'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreatePost;