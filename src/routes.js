import Build from './pages/Build.jsx';
import GoDaddy from './pages/GoDaddy.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import Projects from './pages/Projects.jsx';
import Ramblett from './pages/Ramblett.jsx';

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
    path: '/godaddy/',
    Page: GoDaddy,
    title: 'GoDaddy | Aimen Altaiyeb',
    description: 'My work at GoDaddy: the gTLD domain page, release automation for a shared component library, and a customer-facing website for three brands.'
  },
  {
    path: '/projects/',
    Page: Projects,
    title: 'Other projects | Aimen Altaiyeb',
    description: 'Mimi Money, a household finance app built around one number, and two open source projects for people who build with AI.'
  }
];

/** Addresses that moved. scripts/prerender.js writes a page for each that leads on. */
export const moved = { '/work/': '/godaddy/' };

export const notFound = { path: '/404.html', Page: NotFound, title: 'Page not found | Aimen Altaiyeb' };

export function matchRoute(pathname) {
  const path = pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
  return routes.find((route) => route.path === path) || notFound;
}
