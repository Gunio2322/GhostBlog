import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from './App.js';

const container = document.getElementById('root');

hydrateRoot(
  container,
  <BrowserRouter>
    <App />
  </BrowserRouter>
);