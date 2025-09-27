import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Layout from './components/Layout.js';
import HomePage from './pages/Homepage.js';
import HomepageSimple from './pages/HomepageSimple.js';
import BlogPost from './pages/BlogPost.js';
import BlogPostSimple from './pages/BlogPostSimple.js';
import Dashboard from './pages/Dashboard.js';
import CreatePost from './pages/CreatePost.js';
import CreatePostSimple from './pages/CreatePostSimple.js';
import EditPost from './pages/EditPost.js';
import EditPostSimple from './pages/EditPostSimple.js';

function App({ posts = [], post = null, postError = null }) {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomepageSimple posts={posts} />} />
        <Route path="/post/:slug" element={<BlogPostSimple post={post} error={postError} />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/create" element={<CreatePostSimple />} />
        <Route path="/admin/edit/:id" element={<EditPostSimple post={post} error={postError} />} />
      </Routes>
    </Layout>
  );
}

export default App;