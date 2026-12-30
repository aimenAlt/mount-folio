import React from 'react';
import Activity from './Activity.jsx';
import { GODADDY_GLANCE } from '../lib/godaddy.js';
import './AtAGlance.scss';

const Glyph = ({ children }) => (
  <svg className="glance__glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{children}</svg>
);

const APP = (file) => <img className="glance__icon" src={`/icons/${file}.webp`} width="48" height="48" alt="" />;

const PROJECTS = [
  { href: '/ramblett/', name: 'Ramblett', text: 'My own app for notes, to-dos and events', icon: APP('ramblett') },
  {
    href: '/godaddy/',
    name: 'GoDaddy',
    text: GODADDY_GLANCE,
    icon: <Glyph><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3Z" /></Glyph>
  },
  { href: '/projects/#mimi-money', name: 'Mimi Money', text: 'What is safe to spend until payday', icon: APP('mimi') },
  {
    href: '/projects/#open-source',
    name: 'Open source',
    text: 'Tools for building with AI',
    icon: <Glyph><path d="m8.5 7.5-5 4.5 5 4.5M15.5 7.5l5 4.5-5 4.5M13.5 5l-3 14" /></Glyph>
  }
];

/** Everything he made, seen at once: four across on a computer, a list on a phone. */
export default function AtAGlance() {
  return (
    <section className="wrap glance" aria-label="At a glance">
      <ul className="glance__list">
        {PROJECTS.map(({ href, name, text, icon }) => (
          <li key={name}>
            <a className="glance__link" href={href}>
              {icon}
              <span>
                <strong>{name}</strong>
                <span className="glance__text">{text}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <Activity />
    </section>
  );
}
