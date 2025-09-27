import express from 'express';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Helmet } from 'react-helmet';
import path from 'path';
import cors from 'cors';
import dotenv from 'dotenv';

import App from './App.js';
import { ghostService } from './services/ghostService.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Dodane dla formularzy HTML
app.use('/static', express.static(path.resolve(__dirname, 'public')));

// API Routes
app.get('/api/posts', async (req, res) => {
  try {
    const { limit = 10, page = 1 } = req.query;
    const posts = await ghostService.getAllPosts(parseInt(limit), parseInt(page));
    res.json(posts);
  } catch (error) {
    console.error('API Error - getAllPosts:', error);
    res.status(500).json({ error: 'Błąd pobierania postów' });
  }
});

app.post('/api/posts', async (req, res) => {
  try {
    const newPost = await ghostService.createPost(req.body);
    res.json(newPost);
  } catch (error) {
    console.error('API Error - createPost:', error);
    res.status(500).json({ error: 'Błąd tworzenia postu: ' + error.message });
  }
});

// HTML Form endpoint dla tworzenia postów
app.post('/admin/create-post', async (req, res) => {
  try {
    const postData = {
      title: req.body.title,
      html: req.body.content,
      excerpt: req.body.excerpt,
      status: req.body.submitAction || 'draft',
      featured: req.body.featured === 'on' || false
    };
    
    const newPost = await ghostService.createPost(postData);
    
    // Przekieruj do dashboardu z sukcesem
    res.redirect('/admin?success=Post utworzony pomyślnie');
  } catch (error) {
    console.error('FORM Error - createPost:', error);
    res.redirect('/admin/create?error=' + encodeURIComponent('Błąd tworzenia postu: ' + error.message));
  }
});

// POST endpoint dla edycji postu
app.post('/admin/edit-post/:id', async (req, res) => {
  try {
    const postData = {
      title: req.body.title,
      content: req.body.content,
      excerpt: req.body.excerpt,
      status: req.body.submitAction || 'draft',
      featured: req.body.featured === 'on' || false
    };
    
    const updatedPost = await ghostService.updatePost(req.params.id, postData);
    
    // Przekieruj do postu z sukcesem
    res.redirect(`/post/${updatedPost.slug}?success=Post zaktualizowany pomyślnie`);
  } catch (error) {
    console.error('FORM Error - updatePost:', error);
    res.redirect(`/admin/edit/${req.params.id}?error=` + encodeURIComponent('Błąd aktualizacji postu: ' + error.message));
  }
});

// POST endpoint dla usuwania postu
app.post('/admin/delete-post/:id', async (req, res) => {
  try {
    const result = await ghostService.deletePost(req.params.id);
    
    // Przekieruj do strony głównej z sukcesem
    res.redirect('/?success=Post został usunięty pomyślnie');
  } catch (error) {
    console.error('FORM Error - deletePost:', error);
    res.redirect(`/admin/edit/${req.params.id}?error=` + encodeURIComponent('Błąd usuwania postu: ' + error.message));
  }
});

app.get('/api/posts/:slug', async (req, res) => {
  try {
    const post = await ghostService.getPostBySlug(req.params.slug);
    res.json(post);
  } catch (error) {
    console.error('API Error - getPostBySlug:', error);
    res.status(500).json({ error: 'Błąd pobierania postu' });
  }
});

app.put('/api/posts/:id', async (req, res) => {
  try {
    const updatedPost = await ghostService.updatePost(req.params.id, req.body);
    res.json(updatedPost);
  } catch (error) {
    console.error('API Error - updatePost:', error);
    res.status(500).json({ error: 'Błąd aktualizacji postu' });
  }
});

app.delete('/api/posts/:id', async (req, res) => {
  try {
    const result = await ghostService.deletePost(req.params.id);
    res.json(result);
  } catch (error) {
    console.error('API Error - deletePost:', error);
    res.status(500).json({ error: 'Błąd usuwania postu' });
  }
});

// Template HTML
const template = (content, helmet, initialData = {}) => `
<!DOCTYPE html>
<html ${helmet.htmlAttributes.toString()}>
  <head>
    ${helmet.title.toString()}
    ${helmet.meta.toString()}
    ${helmet.link.toString()}
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>
      /* Proste style wbudowane */
      body { font-family: Arial, sans-serif; margin: 0; padding: 20px; line-height: 1.6; }
      .layout { max-width: 1200px; margin: 0 auto; }
      .header { border-bottom: 1px solid #eee; padding-bottom: 20px; margin-bottom: 30px; }
      .nav a { margin-right: 20px; text-decoration: none; color: #0066cc; }
      .nav a:hover { text-decoration: underline; }
      .post-list { display: grid; gap: 20px; }
      .post-card { border: 1px solid #ddd; padding: 20px; border-radius: 8px; }
      .post-meta { color: #666; font-size: 0.9em; }
      .btn { background: #0066cc; color: white; padding: 10px 20px; border: none; border-radius: 4px; text-decoration: none; display: inline-block; }
      .btn:hover { background: #0052a3; }
      .form-group { margin-bottom: 15px; }
      .form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
      .form-group input, .form-group textarea, .form-group select { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; }
      .success-message { background: #d4edda; color: #155724; padding: 20px; border-radius: 4px; text-align: center; }
      .error-message { background: #f8d7da; color: #721c24; padding: 20px; border-radius: 4px; }
    </style>
  </head>
  <body ${helmet.bodyAttributes.toString()}>
    <div id="root">${content}</div>
    <script>
      window.__INITIAL_DATA__ = ${JSON.stringify(initialData)};
    </script>
    <!-- Bundle JS tymczasowo wyłączony -->
    <!-- <script src="/static/bundle.js"></script> -->
  </body>
</html>
`;

// SSR Route Handler
app.get('*', async (req, res) => {
  const context = {};
  
  try {
    // Pobierz dane w zależności od ścieżki
    let posts = [];
    let post = null;
    let postError = null;
    
    if (req.url === '/' || req.url === '') {
      // Strona główna - pobierz wszystkie posty
      try {
        posts = await ghostService.getAllPosts();
        console.log(`📖 Pobrano ${posts.length} postów dla strony głównej`);
      } catch (error) {
        console.error('⚠️  Błąd pobierania postów dla SSR:', error.message);
        posts = ghostService.getDemoPosts(); // Używa demo danych
      }
    } else if (req.url.startsWith('/post/')) {
      // Pojedynczy post - pobierz post po slug
      const slug = req.url.replace('/post/', '');
      try {
        post = await ghostService.getPostBySlug(slug);
        console.log(`📄 Pobrano post: ${post.title}`);
      } catch (error) {
        console.error(`⚠️  Błąd pobierania postu "${slug}":`, error.message);
        postError = `Post "${slug}" nie został znaleziony.`;
      }
    } else if (req.url.startsWith('/admin/edit/')) {
      // Edycja postu - pobierz post po ID
      const postId = req.url.replace('/admin/edit/', '');
      try {
        post = await ghostService.getPostById(postId);
        console.log(`✏️ Pobrano post do edycji: ${post.title}`);
      } catch (error) {
        console.error(`⚠️  Błąd pobierania postu do edycji "${postId}":`, error.message);
        postError = `Post "${postId}" nie został znaleziony lub nie można go edytować.`;
      }
    }
    
    const content = renderToString(
      <StaticRouter location={req.url} context={context}>
        <App posts={posts} post={post} postError={postError} />
      </StaticRouter>
    );
    
    const helmet = Helmet.renderStatic();
    
    if (context.url) {
      return res.redirect(301, context.url);
    }
    
    if (context.status === 404) {
      res.status(404);
    }
    
    const html = template(content, helmet);
    res.send(html);
    
  } catch (error) {
    console.error('SSR Error:', error);
    res.status(500).send('Internal Server Error');
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Frontend: http://localhost:${PORT}`);
  console.log(`Dashboard: http://localhost:${PORT}/admin`);
});