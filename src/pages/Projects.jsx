import React from 'react';
import MimiMoney from '../components/MimiMoney.jsx';
import OpenSource from '../components/OpenSource.jsx';
import './Projects.scss';

export default function Projects() {
  return (
    <>
      <section className="wrap page-head">
        <h1 className="page-title">Other projects</h1>
        <nav className="page-links" aria-label="On this page">
          <a className="tap" href="#mimi-money">Mimi Money</a>
          <a className="tap" href="#open-source">Open source</a>
          <a className="tap" href="#earlier">Earlier work</a>
        </nav>
      </section>

      <section className="wrap page-first" aria-labelledby="mimi-money">
        <MimiMoney full />
      </section>

      <section className="wrap section" aria-labelledby="open-source">
        <h2 id="open-source" className="section-title page-title-gap">Open source</h2>
        <OpenSource full />
      </section>

      <section className="wrap section" aria-labelledby="earlier">
        <h2 id="earlier" className="section-title">Earlier work</h2>
        <p className="lead">
          For Verizon, through Revature, I built an internal store app in Angular on a PostgreSQL database, from
          registration and sign-in to browsing and checkout.
        </p>
      </section>
    </>
  );
}
