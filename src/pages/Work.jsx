import React from 'react';
import Shot from '../components/Shot.jsx';
import './Work.scss';

const GODADDY = [
  {
    title: 'Domain product page',
    text: 'I rebuilt the gTLD page on the shared component library, with domain availability and purchase built in. The table took the most work: hundreds of domain extensions you can search and filter.'
  },
  {
    title: 'Right-to-left layout',
    text: 'I added it to the shared components three brands use.'
  }
];

export default function Work() {
  return (
    <>
      <section className="wrap work-head">
        <h1 className="page-title">Work</h1>
      </section>

      <section className="wrap work-first" aria-labelledby="godaddy-title">
        <h2 id="godaddy-title" className="work-title">GoDaddy</h2>
        <p className="soft">Public pages only.</p>
        <Shot name="domainPage" shape="wide" className="work-picture" />
        <div className="columns work-items">
          {GODADDY.map(({ title, text }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p className="soft">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap work-section" aria-labelledby="earlier-title">
        <h2 id="earlier-title" className="work-title">Verizon, through Revature</h2>
        <p className="soft work-earlier">
          I built an internal store app in Angular on a PostgreSQL database, from registration and sign-in to browsing
          and checkout.
        </p>
      </section>
    </>
  );
}
