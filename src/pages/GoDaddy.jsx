import React from 'react';
import ReleaseSteps from '../components/ReleaseSteps.jsx';
import Shot from '../components/Shot.jsx';
import { GODADDY_PAGE, GODADDY_ROLES } from '../lib/godaddy.js';
import './Build.scss';
import './Projects.scss';
import './GoDaddy.scss';

const { title, intro, marketing, releases, components, domain, running, team } = GODADDY_PAGE;

function Rows({ rows }) {
  return (
    <ul className="rows page-rows godaddy-rows">
      {rows.map(([name, text]) => (
        <li className="row" key={name}>
          <h3 className="item-title">{name}</h3>
          <p className="soft">{text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function GoDaddy() {
  return (
    <>
      <section className="wrap page-head">
        <h1 className="page-title">{title}</h1>
        <p className="intro">{intro}</p>
        <p className="godaddy-roles">{GODADDY_ROLES}</p>
      </section>

      <section className="wrap page-first" aria-labelledby="marketing">
        <h2 id="marketing" className="section-title">{marketing.title}</h2>
        <p className="lead">{marketing.lead}</p>
        <p className="godaddy-text">{marketing.text}</p>
      </section>

      <section className="wrap section" aria-labelledby="releases">
        <h2 id="releases" className="section-title">{releases.title}</h2>
        <p className="lead">{releases.lead}</p>
        <p className="godaddy-text">{releases.text}</p>
        <dl className="columns who__numbers godaddy-numbers">
          {releases.numbers.map(([number, label]) => (
            <div key={number}>
              <dt>{label}</dt>
              <dd>{number}</dd>
            </div>
          ))}
        </dl>
        <ReleaseSteps />
      </section>

      <section className="wrap section" aria-labelledby="components">
        <h2 id="components" className="section-title">{components.title}</h2>
        <p className="lead">{components.lead}</p>
        <Rows rows={components.rows} />
      </section>

      <section className="wrap section" aria-labelledby="domain">
        <h2 id="domain" className="section-title">{domain.title}</h2>
        <p className="lead">{domain.lead}</p>
        <p className="godaddy-text">{domain.text}</p>
        {/* A phone gets a part of the table it can read. The hidden picture is lazy, so it isn't downloaded. */}
        <Shot name="domainPagePhone" shape="table" className="page-picture godaddy-table" />
        <Shot name="domainPage" shape="wide" className="page-picture godaddy-whole" />
        <p className="page-caption">{domain.caption}</p>
      </section>

      <section className="wrap section" aria-labelledby="running">
        <h2 id="running" className="section-title">{running.title}</h2>
        <p className="lead">{running.text}</p>
      </section>

      <section className="wrap section" aria-labelledby="team">
        <h2 id="team" className="section-title">{team.title}</h2>
        <Rows rows={team.rows} />
      </section>
    </>
  );
}
