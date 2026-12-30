import React from 'react';
import { Clip, ClipButton, useClip } from '../components/Clip.jsx';
import Shot from '../components/Shot.jsx';
import { has } from '../lib/shots.js';
import './Ramblett.scss';

const CAPTURE_STEPS = [
  ['It saves on the device first.', "Offline works too. It syncs when there's a connection."],
  ['Contact and card details come out.', 'Phone numbers, email addresses and card numbers are replaced with labels.'],
  ['Code reads the dates, AI does the sorting.', 'One model call, checked against a fixed format.'],
  ["Items land where you'd look.", 'Notes, to-dos and events, with dates and reminders.']
];

function InUse() {
  const clip = useClip();
  const withClip = has('clip');
  return (
    <section className="wrap in-use" aria-label="Ramblett in use">
      <div className={`stage in-use__stage ${withClip ? '' : 'in-use__stage--text'}`}>
        {withClip && <Clip clip={clip} className="in-use__clip" />}
        <div className="in-use__text">
          <h2 className="stage-title">What happens to one capture</h2>
          <ol>
            {CAPTURE_STEPS.map(([title, text]) => (
              <li key={title}>
                <strong>{title}</strong>
                <br />
                <span>{text}</span>
              </li>
            ))}
          </ol>
          {withClip && <ClipButton clip={clip} />}
        </div>
      </div>
    </section>
  );
}

function PhoneFigure({ name, theme, caption }) {
  return (
    <figure className="phone">
      <Shot name={name} theme={theme} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

const Pair = ({ children }) => <div className="pair">{children}</div>;

const PHONES = [
  { name: 'capture', caption: 'Capture, iPhone' },
  { name: 'sortedItems', caption: 'Sorted items, iPhone' },
  { name: 'todos', caption: 'To-dos, Android' },
  { name: 'reminder', caption: 'A reminder, Android' }
].filter(({ name }) => has(name));

const REVISIONS = [
  {
    before: 'glassBefore',
    after: 'glassAfter',
    text: "Our hand-built glass didn't look like the iPhone's, so I threw it out and used the system's."
  },
  {
    before: 'barBefore',
    after: 'barAfter',
    text: 'Our own bar covered the top of Home as you scrolled. I had it removed.'
  }
].filter(({ before, after }) => has(before, after));

function Design() {
  return (
    <section className="wrap section design" aria-labelledby="design">
      <h2 id="design" className="section-title">I decided how every screen looks</h2>
      <p className="design__statement">
        I want it calm and beautiful, with as little text as possible, and native on each platform.
      </p>
      <Shot name="calendarWeek" shape="wide" className="design__wide" />
      {PHONES.length > 0 && (
        <div className="phones">{PHONES.map((phone) => <PhoneFigure key={phone.name} {...phone} />)}</div>
      )}
      {REVISIONS.length > 0 && (
        <>
          <h3 className="design__subtitle">Nothing visual changed without a before and after I approved</h3>
          <p className="soft design__subtext">I sent back a lot of work that looked fine to the agents building it.</p>
          <div className="columns design__revisions">
            {REVISIONS.map(({ before, after, text }) => (
              <div key={before}>
                <Pair>
                  <PhoneFigure name={before} caption="Rejected" />
                  <PhoneFigure name={after} caption="Approved" />
                </Pair>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </>
      )}
      {has('tabRamblett', 'tabAppleMusic') && (
        <div className="design__measured">
          <div>
            <h3 className="design__subtitle">Measured against Apple's own apps</h3>
            <p className="soft">
              I judged screens side by side and didn't accept close enough. Our selected tab's highlight came from Apple
              Music.
            </p>
          </div>
          <Pair>
            <PhoneFigure name="tabRamblett" caption="Ramblett" />
            <PhoneFigure name="tabAppleMusic" caption="Apple Music" />
          </Pair>
        </div>
      )}
    </section>
  );
}

const DECISIONS = [
  {
    title: 'Mask contact and card details before the AI',
    text: 'Phone numbers, email addresses and card numbers are replaced with labels first.',
    gaveUp: 'Engineering time, spent checking that it works.',
    why: "Privacy is the product's promise."
  },
  {
    title: 'One capture box, three views',
    gaveUp: 'Contact features, an inbox and a fourth view.',
    why: 'To keep it simple.'
  },
  {
    title: 'Two paid plans, no free one',
    gaveUp: 'A free version.',
    why: 'A free plan is easier to add later than to take away. Sharing at home is the reason to choose Family.'
  },
  {
    title: 'One codebase, one backend service',
    text: 'Daily caps on AI spend, and a backup provider.',
    gaveUp: 'Some control. I accept platform limits and some lock-in.',
    why: 'To keep costs down.'
  },
  {
    title: 'A staged launch',
    text: 'Testers first on phones, then the public release.',
    gaveUp: 'Reaching everyone on day one.',
    why: 'To test real purchases before the public iPhone launch.'
  },
  {
    title: 'If a main job breaks, nothing ships',
    text: 'A main job is what people open the app to do.',
    gaveUp: 'Fixing every small cosmetic flaw first.',
    why: 'To balance quality against speed.'
  }
];

function Decisions() {
  return (
    <section className="wrap section" aria-labelledby="decisions">
      <h2 id="decisions" className="section-title">Decisions I made</h2>
      <ul className="rows decisions">
        {DECISIONS.map(({ title, text, gaveUp, why }) => (
          <li className="row" key={title}>
            <div>
              <h3 className="item-title">{title}</h3>
              {text && <p className="soft">{text}</p>}
            </div>
            <p><span className="decisions__label">Gave up</span>{gaveUp}</p>
            <p><span className="decisions__label">Why</span>{why}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Privacy() {
  return (
    <section className="wrap section" aria-labelledby="privacy">
      <h2 id="privacy" className="section-title">Private by design</h2>
      <p className="soft privacy__intro">
        Phone numbers, email addresses and card numbers are masked before the AI sorts the text. Your saved note keeps
        the original.
      </p>
      <div>
        <div className="row privacy__example">
          <div>
            <h3>What you say</h3>
            <p>
              Call the plumber at <mark>512-555-0142</mark> tomorrow at 3 and send the quote to{' '}
              <mark>sam@example.com</mark>
            </p>
          </div>
          <div>
            <h3>What the AI model gets</h3>
            <p>
              Call the plumber at <strong className="nowrap">[PHONE_1]</strong> tomorrow at 3 and send the quote to{' '}
              <strong className="nowrap">[EMAIL_1]</strong>
            </p>
          </div>
        </div>
      </div>
      <p className="privacy__note">An illustrated example, not a screenshot.</p>
    </section>
  );
}

function BuildLink() {
  return (
    <section className="wrap section" aria-labelledby="built">
      <div className="stage built">
        <div>
          <h2 id="built" className="stage-title">I led it. AI agents built it.</h2>
          <p>The roles, rules and release gates that let them work in parallel.</p>
        </div>
        <a className="tap link-strong" href="/ramblett/build/">See how it was built</a>
      </div>
    </section>
  );
}

export default function Ramblett() {
  return (
    <>
      <section className="wrap case-head">
        <h1 className="page-title">
          Ramblett sorts whatever you say into notes, <span className="nowrap">to-dos</span> and events
        </h1>
        <p className="intro">
          I designed it, made the product and business decisions, and directed the AI agents that built it. Anyone
          can use it on the web, and the iPhone and Android apps are in beta. One codebase runs all three.
        </p>
        <a className="tap link-strong case-head__visit" href="https://ramblett.com">Visit ramblett.com</a>
      </section>
      <InUse />
      <Design />
      <Decisions />
      <Privacy />
      <BuildLink />
      <section className="wrap section" aria-labelledby="now">
        <div className="split standing">
          <h2 id="now" className="section-title">Where it stands</h2>
          <p>Open to anyone on the web. In beta on iPhone through Apple TestFlight and on Android through Google Play testing.</p>
        </div>
      </section>
    </>
  );
}
