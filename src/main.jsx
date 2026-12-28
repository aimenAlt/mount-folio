import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/main.scss';
import App from './App.jsx';
import { syncStoredTheme } from './lib/theme.js';
import { matchRoute } from './routes.js';

const root = document.getElementById('root');
const app = <App route={matchRoute(window.location.pathname)} />;

// The built pages arrive with their HTML in place. The dev server's don't.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

syncStoredTheme();
