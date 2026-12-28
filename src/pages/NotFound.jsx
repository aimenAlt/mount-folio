import React from 'react';
import './NotFound.scss';

export default function NotFound() {
  return (
    <section className="wrap not-found">
      <h1 className="page-title">Page not found</h1>
      <a className="tap link-strong" href="/">Go to the home page</a>
    </section>
  );
}
