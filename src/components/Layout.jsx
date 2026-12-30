import React, { useState } from 'react';
import { EMAIL, GITHUB, LINKEDIN, NAME, RESUME } from '../lib/site.js';
import { toggleTheme } from '../lib/theme.js';
import './Layout.scss';

/** Bold on its own page, and on the pages under it. */
function NavLink({ href, path, className = '', children }) {
  const under = href !== '/' && path.startsWith(href);
  return (
    <a className={`tap header__link ${className}`} href={href} aria-current={href === path ? 'page' : under || undefined}>
      {children}
    </a>
  );
}

/** Other projects and what is in it. The list opens on hover and by keyboard; Escape closes it. A phone goes to the page. */
function ProjectsMenu({ path }) {
  const [closed, setClosed] = useState(false);
  return (
    <div
      className="header__menu"
      data-closed={closed || undefined}
      onKeyDown={(event) => { if (event.key === 'Escape') setClosed(true); }}
      onMouseLeave={() => setClosed(false)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setClosed(false); }}
    >
      <NavLink href="/projects/" path={path}>
        <span className="header__other">Other&nbsp;</span>projects
        <svg className="header__chevron" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
      </NavLink>
      <ul className="header__list">
        <li><a href="/projects/#mimi-money">Mimi Money</a></li>
        <li><a href="/projects/#open-source">Open source</a></li>
      </ul>
    </div>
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
  return (
    <header className="wrap header">
      <a className="tap header__name" href="/">{NAME}</a>
      <nav className="header__nav" aria-label="Main">
        <NavLink href="/" path={path}>Home</NavLink>
        <NavLink href="/ramblett/" path={path}>Ramblett</NavLink>
        <NavLink href="/godaddy/" path={path}>GoDaddy</NavLink>
        <ProjectsMenu path={path} />
      </nav>
      <div className="header__tools">
        <ThemeSwitch />
        <a className="cta header__cta" href={`mailto:${EMAIL}`}>Email<span className="header__me">&nbsp;me</span></a>
      </div>
    </header>
  );
}

/** For people whose browser opens no mail program. */
function CopyAddress() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // The browser refused: the address stands on the button beside it.
    }
  };
  return (
    <button type="button" className="tap footer__copy needs-js" onClick={copy}>
      <span aria-live="polite">{copied ? 'Copied' : 'Copy address'}</span>
    </button>
  );
}

function Footer() {
  return (
    <footer className="wrap footer">
      <div className="footer__inner">
        <div className="footer__ask">
          <h2 className="section-title">Have a product that needs building?</h2>
          <div className="footer__email">
            <a className="cta" href={`mailto:${EMAIL}`}>Email {EMAIL}</a>
            <CopyAddress />
          </div>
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
