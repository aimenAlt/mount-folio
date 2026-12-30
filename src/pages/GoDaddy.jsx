import React from 'react';
import ReleaseSteps from '../components/ReleaseSteps.jsx';
import Shot from '../components/Shot.jsx';
import { GODADDY, GODADDY_ROLES } from '../lib/godaddy.js';
import './Projects.scss';

const [WEBSITE, DOMAIN, RELEASES] = GODADDY;

export default function GoDaddy() {
  return (
    <>
      <section className="wrap page-head">
        <h1 className="page-title">GoDaddy</h1>
        <p className="intro">{GODADDY_ROLES}</p>
      </section>

      <section className="wrap page-first" aria-labelledby="domain">
        <h2 id="domain" className="section-title">{DOMAIN.title}</h2>
        <p className="lead">
          I rebuilt the gTLD page on the shared component library, with domain availability and purchase built in. The
          table took the most work: hundreds of domain extensions you can search and filter.
        </p>
        <Shot name="domainPage" shape="wide" className="page-picture" />
        <p className="page-caption">The public page on godaddy.com.</p>
      </section>

      <section className="wrap section" aria-labelledby="releases">
        <h2 id="releases" className="section-title">{RELEASES.title}</h2>
        <p className="lead">{RELEASES.text} {RELEASES.result}</p>
        <ReleaseSteps />
      </section>

      <section className="wrap section" aria-labelledby="also">
        <h2 id="also" className="section-title">Also</h2>
        <div className="page-rows">
          <div className="row godaddy__row">
            <div>
              <h3 className="item-title">{WEBSITE.title}</h3>
              <p>{WEBSITE.text}</p>
            </div>
            <p className="godaddy__result">{WEBSITE.result}</p>
          </div>
          <div className="row godaddy__row">
            <div>
              <h3 className="item-title">Right-to-left layout</h3>
              <p>I added it to the shared components.</p>
            </div>
            <p className="godaddy__result">Three brands use them, and they read in either direction.</p>
          </div>
        </div>
      </section>
    </>
  );
}
