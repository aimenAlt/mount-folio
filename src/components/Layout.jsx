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

const Icon = ({ children }) => (
  <svg className="header__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{children}</svg>
);

const Moon = () => <Icon><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></Icon>;

const Sun = () => (
  <Icon>
    <circle cx="12" cy="12" r="4.5" />
    <path d="M12 1.5v2.6M12 19.9v2.6M1.5 12h2.6M19.9 12h2.6M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8" />
  </Icon>
);

// The icon is the theme it switches to. Both are in the page and CSS shows the right one, so it is correct before React loads.
function ThemeSwitch() {
  return (
    <button type="button" className="tap header__theme needs-js" onClick={toggleTheme}>
      <span className="only-light"><Moon /><span className="visually-hidden">Switch to dark theme</span></span>
      <span className="only-dark"><Sun /><span className="visually-hidden">Switch to light theme</span></span>
    </button>
  );
}

function Header({ path }) {
  const onWork = path === '/work/';
  return (
    <header className="wrap header">
      <a className="tap header__name" href="/">{NAME}</a>
      <nav className="header__nav" aria-label="Main">
        {/* A phone has room for one of the two: Work, or Ramblett when Work is the page you are on. */}
        <NavLink href="/ramblett/" path={path} className={onWork ? '' : 'wide-only'}>Ramblett</NavLink>
        <NavLink href="/work/" path={path} className={onWork ? 'wide-only' : ''}>Work</NavLink>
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
