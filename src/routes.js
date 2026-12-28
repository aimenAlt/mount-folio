import Build from './pages/Build.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import Ramblett from './pages/Ramblett.jsx';
import Work from './pages/Work.jsx';

/** One entry per page. scripts/prerender.js writes an HTML file for each. */
export const routes = [
  {
    path: '/',
    Page: Home,
    title: 'Aimen Altaiyeb | Software engineer',
    description: 'I design and ship products end to end. Software engineer at GoDaddy, five years on customer-facing web products. Ramblett is my own app.'
  },
  {
    path: '/ramblett/',
    Page: Ramblett,
    title: 'Ramblett case study | Aimen Altaiyeb',
    description: 'Ramblett sorts whatever you say into notes, to-dos and events. I designed it, made the product and business decisions, and directed the AI agents that built it.'
  },
  {
    path: '/ramblett/build/',
    Page: Build,
    title: 'How I built Ramblett | Aimen Altaiyeb',
    description: 'I led it. AI agents built it. The roles, rules and release gates that let them work in parallel.'
  },
  {
    path: '/work/',
    Page: Work,
    title: 'Work | Aimen Altaiyeb',
    description: 'Ramblett, my own app. The GoDaddy domain product page and right-to-left layout. An internal store app for Verizon, through Revature.'
  }
];

export const notFound = { path: '/404.html', Page: NotFound, title: 'Page not found | Aimen Altaiyeb' };

export function matchRoute(pathname) {
  const path = pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
  return routes.find((route) => route.path === path) || notFound;
}
