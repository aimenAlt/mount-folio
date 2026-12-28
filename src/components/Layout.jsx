import React from 'react';
import { EMAIL, GITHUB, LINKEDIN, NAME, RESUME } from '../lib/site.js';
import { toggleTheme } from '../lib/theme.js';
import './Layout.scss';

function NavLink({ href, path, className = '', children }) {
  return (
    <a className={`tap header__link ${className}`} href={href} aria-current={href === path ? 'page' : undefined}>
      {children}
    </a>
  );
}

// Both labels are in the page and CSS shows the right one, so it is correct before React loads.
function ThemeSwitch() {
  return (
    <button type="button" className="tap header__link header__theme needs-js" onClick={toggleTheme}>
      <span className="only-light">
        <span className="visually-hidden">Switch to dark theme</span>
        <span aria-hidden="true">Dark</span>
      </span>
      <span className="only-dark">
        <span className="visually-hidden">Switch to light theme</span>
        <span aria-hidden="true">Light</span>
      </span>
    </button>
  );
}

function Header({ path }) {
  return (
    <header className="wrap header">
      <a className="tap header__name" href="/">{NAME}</a>
      <nav className="header__nav" aria-label="Main">
        <NavLink href="/ramblett/" path={path} className="wide-only">Ramblett</NavLink>
        <NavLink href="/work/" path={path}>Work</NavLink>
        <ThemeSwitch />
        <a className="tap header__link header__email phone-only" href={`mailto:${EMAIL}`}>Email</a>
        <a className="cta header__cta wide-only" href={`mailto:${EMAIL}`}>Email me</a>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="wrap footer">
      <div className="footer__inner">
        <div className="footer__ask">
          <h2 className="section-title">Have a product that needs building?</h2>
          <a className="cta" href={`mailto:${EMAIL}`}>Email {EMAIL}</a>
        </div>
        <nav className="footer__links" aria-label="Profiles">
          {__HAS_RESUME__ && <a className="tap" href={`/${RESUME}`}>Résumé (PDF)</a>}
          <a className="tap" href={LINKEDIN}>LinkedIn</a>
          <a className="tap" href={GITHUB}>GitHub</a>
          <span className="tap soft">Austin, TX (Remote)</span>
        </nav>
      </div>
    </footer>
  );
}

export default function Layout({ path, children }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header path={path} />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
    </>
  );
}
