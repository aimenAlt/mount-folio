import React from 'react';
import Shot from '../components/Shot.jsx';
import { has } from '../lib/shots.js';
import './Work.scss';

function WideFigure({ name, title }) {
  if (!has(name)) return null;
  return (
    <figure className="work-wide">
      <Shot name={name} shape="wide" />
      <figcaption><strong>{title}</strong> <span>on the web</span></figcaption>
    </figure>
  );
}

const PHONES = [
  ['capture', 'Capture', 'iPhone'],
  ['sortedItems', 'Sorted items', 'iPhone'],
  ['todos', 'To-dos', 'Android'],
  ['reminder', 'A reminder', 'Android']
].filter(([name]) => has(name));

const GODADDY = [
  {
    name: 'domainPage',
    title: 'Domain product page',
    text: 'I rebuilt it on the shared component library, with domain availability and purchase built in.'
  },
  {
    name: 'rightToLeft',
    title: 'Right-to-left layout',
    text: 'I added it to the shared components three brands use.'
  }
];

export default function Work() {
  return (
    <>
      <section className="wrap work-head">
        <h1 className="page-title">Work</h1>
        <nav aria-label="Projects on this page">
          <a className="tap" href="#ramblett">Ramblett</a>
          <a className="tap" href="#godaddy">GoDaddy</a>
          <a className="tap" href="#earlier">Verizon</a>
        </nav>
      </section>

      <section id="ramblett" className="wrap work-ramblett" aria-labelledby="ramblett-title">
        <div className="work-ramblett__head">
          <div>
            <h2 id="ramblett-title" className="work-title">Ramblett</h2>
            <p className="soft">
              My own app. I designed it, made the product and business decisions, and directed the AI agents that built
              it.
            </p>
          </div>
          <a className="tap link-strong" href="/ramblett/">Read the case study</a>
        </div>
        <WideFigure name="sortedDay" title="A sorted day" />
        {PHONES.length > 0 && (
          <div className="work-phones">
            {PHONES.map(([name, title, device]) => (
              <figure key={name}>
                <Shot name={name} />
                <figcaption><strong>{title}</strong><br /><span>{device}</span></figcaption>
              </figure>
            ))}
          </div>
        )}
        <WideFigure name="calendarWeek" title="Calendar week" />
      </section>

      <section id="godaddy" className="wrap work-section" aria-labelledby="godaddy-title">
        <h2 id="godaddy-title" className="work-title">GoDaddy</h2>
        <p className="soft">Public pages only. My part is named under each one.</p>
        <div className="columns work-items">
          {GODADDY.map(({ name, title, text }) => (
            <div key={name}>
              <Shot name={name} shape="wide" />
              <h3>{title}</h3>
              <p className="soft">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="earlier" className="wrap work-section" aria-labelledby="earlier-title">
        <h2 id="earlier-title" className="work-title">Verizon, through Revature</h2>
        <p className="soft work-earlier">
          I built an internal store app in Angular on a PostgreSQL database, from registration and sign-in to browsing
          and checkout.
        </p>
      </section>
    </>
  );
}
