import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';

import PostCard from '../components/PostCard.js';
// import { ghostService } from '../services/ghostService.js'; // Używamy API

function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadPosts();
  }, [currentPage]);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/posts?limit=6&page=${currentPage}`);
      if (!response.ok) {
        throw new Error('Błąd pobierania postów');
      }
      const data = await response.json();
      setPosts(data);
      setTotalPages(data.meta?.pagination?.pages || 1);
    } catch (err) {
      setError('Nie można załadować postów. Sprawdź konfigurację Ghost API.');
      console.error('Błąd ładowania postów:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Ładowanie postów...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <h2>⚠️ Błąd</h2>
        <p>{error}</p>
        <button onClick={loadPosts} className="retry-button">
          Spróbuj ponownie
        </button>
      </div>
    );
  }

  return (
    <div className="homepage">
      <Helmet>
        <title>GhostBlog - Najnowsze posty</title>
        <meta name="description" content="Najnowsze posty na blogu GhostBlog. React SSR z Ghost CMS." />
      </Helmet>

      <section className="hero">
        <h1>Witaj w GhostBlog! 👻</h1>
        <p>Nowoczesny blog stworzony z React SSR i Ghost CMS</p>
      </section>

      <section className="posts-section">
        <h2>Najnowsze posty</h2>
        
        {posts.length === 0 ? (
          <div className="no-posts">
            <h3>Brak postów</h3>
            <p>Nie znaleziono żadnych opublikowanych postów.</p>
          </div>
        ) : (
          <>
            <div className="posts-grid">
              {posts.map(post => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <button 
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="pagination-button"
                >
                  ← Poprzednia
                </button>
                
                <span className="pagination-info">
                  Strona {currentPage} z {totalPages}
                </span>
                
                <button 
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="pagination-button"
                >
                  Następna →
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}

export default HomePage;