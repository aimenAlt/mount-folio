import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export { moved, notFound, routes } from './routes.js';
export { LEGACY_RESUMES, NAME, EMAIL, GITHUB, LINKEDIN, RESUME, SITE } from './lib/site.js';

export const render = (route) => renderToString(<App route={route} />);
