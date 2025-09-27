import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';

// import { ghostService } from '../services/ghostService.js'; // Używamy API endpoints

function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/posts?limit=50&page=1');
      if (!response.ok) {
        throw new Error('Błąd pobierania postów');
      }
      const data = await response.json();
      setPosts(data);
    } catch (err) {
      setError('Nie można załadować postów. Sprawdź konfigurację Ghost API.');
      console.error('Błąd ładowania postów:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePost = async (postId) => {
    try {
      const response = await fetch(`/api/posts/${postId}`, {
        method: 'DELETE'
      });
      if (!response.ok) {
        throw new Error('Błąd usuwania postu');
      }
      setPosts(posts.filter(post => post.id !== postId));
      setDeleteConfirm(null);
      alert('Post został usunięty!');
    } catch (err) {
      alert('Błąd usuwania postu: ' + err.message);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pl-PL', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusBadge = (status) => {
    const badges = {
      published: { text: 'Opublikowany', class: 'status-published' },
      draft: { text: 'Szkic', class: 'status-draft' },
      scheduled: { text: 'Zaplanowany', class: 'status-scheduled' }
    };
    
    const badge = badges[status] || { text: status, class: 'status-unknown' };
    
    return (
      <span className={`status-badge ${badge.class}`}>
        {badge.text}
      </span>
    );
  };

  return (
    <div className="dashboard">
      <Helmet>
        <title>Dashboard - GhostBlog</title>
        <meta name="description" content="Panel administracyjny GhostBlog" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <header className="dashboard-header">
        <h1>📊 Dashboard</h1>
        <Link to="/admin/create" className="create-button">
          ➕ Nowy post
        </Link>
      </header>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Ładowanie postów...</p>
        </div>
      )}

      {error && (
        <div className="error">
          <h3>⚠️ Błąd</h3>
          <p>{error}</p>
          <button onClick={loadPosts} className="retry-button">
            Spróbuj ponownie
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="dashboard-content">
          <div className="stats">
            <div className="stat-card">
              <h3>Wszystkie posty</h3>
              <span className="stat-number">{posts.length}</span>
            </div>
            <div className="stat-card">
              <h3>Opublikowane</h3>
              <span className="stat-number">
                {posts.filter(p => p.status === 'published').length}
              </span>
            </div>
            <div className="stat-card">
              <h3>Szkice</h3>
              <span className="stat-number">
                {posts.filter(p => p.status === 'draft').length}
              </span>
            </div>
          </div>

          <div className="posts-table">
            <h2>Zarządzaj postami</h2>
            
            {posts.length === 0 ? (
              <div className="no-posts">
                <p>Brak postów do wyświetlenia.</p>
                <Link to="/admin/create" className="create-first-post">
                  Stwórz pierwszy post
                </Link>
              </div>
            ) : (
              <div className="table-responsive">
                <table>
                  <thead>
                    <tr>
                      <th>Tytuł</th>
                      <th>Status</th>
                      <th>Data</th>
                      <th>Autor</th>
                      <th>Akcje</th>
                    </tr>
                  </thead>
                  <tbody>
                    {posts.map(post => (
                      <tr key={post.id}>
                        <td>
                          <div className="post-title-cell">
                            <Link to={`/post/${post.slug}`} className="post-title-link">
                              {post.title}
                            </Link>
                            {post.featured && (
                              <span className="featured-badge">⭐ Wyróżniony</span>
                            )}
                          </div>
                        </td>
                        <td>{getStatusBadge(post.status)}</td>
                        <td>{formatDate(post.published_at || post.created_at)}</td>
                        <td>
                          {post.primary_author ? post.primary_author.name : 'Brak autora'}
                        </td>
                        <td>
                          <div className="action-buttons">
                            <Link 
                              to={`/admin/edit/${post.id}`} 
                              className="edit-button"
                              title="Edytuj post"
                            >
                              ✏️
                            </Link>
                            <button
                              onClick={() => setDeleteConfirm(post.id)}
                              className="delete-button"
                              title="Usuń post"
                            >
                              🗑️
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal potwierdzenia usunięcia */}
      {deleteConfirm && (
        <div className="delete-modal">
          <div className="modal-content">
            <h3>Potwierdź usunięcie</h3>
            <p>Czy na pewno chcesz usunąć ten post? Ta akcja jest nieodwracalna.</p>
            <div className="modal-buttons">
              <button 
                onClick={() => handleDeletePost(deleteConfirm)}
                className="confirm-delete"
              >
                Tak, usuń
              </button>
              <button 
                onClick={() => setDeleteConfirm(null)}
                className="cancel-delete"
              >
                Anuluj
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;