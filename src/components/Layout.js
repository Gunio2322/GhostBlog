import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

import '../styles/layout.css';

function Layout({ children }) {
  return (
    <div className="layout">
      <Helmet>
        <title>GhostBlog - Nowoczesny Blog SSR</title>
        <meta name="description" content="Blog stworzony z React SSR i Ghost CMS" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="GhostBlog" />
        <meta property="og:description" content="Blog stworzony z React SSR i Ghost CMS" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://ghostblog.example.com" />
      </Helmet>
      
      <header className="header">
        <div className="container">
          <Link to="/" className="logo">
            <h1>👻 GhostBlog</h1>
          </Link>
          
          <nav className="nav">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/admin" className="nav-link">Dashboard</Link>
          </nav>
        </div>
      </header>
      
      <main className="main">
        <div className="container">
          {children}
        </div>
      </main>
      
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 GhostBlog. Powered by React SSR & Ghost CMS</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;