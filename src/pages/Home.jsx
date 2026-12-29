import React from 'react';
import AgentFlow from '../components/AgentFlow.jsx';
import { Clip, ClipButton, useClip } from '../components/Clip.jsx';
import ReleaseSteps from '../components/ReleaseSteps.jsx';
import Shot from '../components/Shot.jsx';
import { has } from '../lib/shots.js';
import { EMAIL } from '../lib/site.js';
import './Home.scss';

function Hero() {
  const clip = useClip();
  const withClip = has('clip');
  return (
    <section className="wrap hero">
      <div className="hero__text">
        <h1 className="hero__title">I design and ship products end to end.</h1>
        <p className="hero__lead">
          Software engineer at GoDaddy, five years on customer-facing web products. Ramblett is my own app: I designed
          it, made the product and business decisions, and directed the AI agents that built it.
        </p>
        <div className="hero__actions">
          <a className="cta" href={`mailto:${EMAIL}`}>Email me</a>
          <a className="tap link-strong" href="/ramblett/">See Ramblett</a>
        </div>
      </div>
      <div className={`stage hero__stage ${withClip ? '' : 'hero__stage--text'}`}>
        <div className="hero__caption">
          <h2>
            <span className="nowrap">One sentence in.</span>
            <br />
            Notes, <span className="nowrap">to-dos</span> and events out.
          </h2>
          {withClip && (
            <>
              <p>Ramblett on iPhone.</p>
              <ClipButton clip={clip} />
            </>
          )}
        </div>
        {withClip && <Clip clip={clip} className="hero__clip" />}
      </div>
    </section>
  );
}

function Ramblett() {
  return (
    <section className="wrap section ramblett" aria-labelledby="ramblett">
      <div className="ramblett__head">
        <div className="ramblett__intro">
          <h2 id="ramblett" className="section-title">Ramblett</h2>
          <p className="lead">
            Type or say anything into one box. It is saved at once, then AI turns it into notes,{' '}
            <span className="nowrap">to-dos</span> and calendar events with dates and reminders.
          </p>
        </div>
        <a className="tap link-strong" href="/ramblett/">Read the case study</a>
      </div>
      <Shot name="sortedDay" shape="wide" />
      <div className="columns ramblett__facts">
        <div>
          <h3>What I did</h3>
          <p className="soft">
            I designed it, made the product and business decisions, set the architecture and directed the AI agents that
            built it.
          </p>
        </div>
        <div>
          <h3>What was hard</h3>
          <p className="soft">
            Keeping personal details away from the AI. Phone numbers and email addresses are stripped before any model
            sees the text.
          </p>
        </div>
        <div>
          <h3>Where it stands</h3>
          <p className="soft">In private beta. One codebase runs on iPhone, Android and the web.</p>
        </div>
      </div>
    </section>
  );
}

function MimiMoney() {
  const clip = useClip();
  if (!has('mimiClip', 'mimiSpending')) return null;
  return (
    <section className="wrap section" aria-labelledby="mimi">
      <div className="mimi">
        <div className="mimi__text">
          <h2 id="mimi" className="stage-title">Mimi Money</h2>
          <p className="mimi__lead">
            Can we buy this? One number answers it: what is safe to spend until payday, after the bills that come first.
          </p>
          <p>
            A private app for my household, on iPhone, Android and the web. I designed it and directed the AI agents
            that built it. The AI sorts purchases and asks when it isn't sure. Tested code does every sum.
          </p>
          <ClipButton clip={clip} />
          <p className="mimi__note">The names and amounts shown are made up.</p>
        </div>
        <div className="mimi__phones">
          <Clip clip={clip} name="mimiClip" className="mimi__clip" />
          <Shot name="mimiSpending" className="mimi__still" />
        </div>
      </div>
    </section>
  );
}

function HowIUseAi() {
  return (
    <section className="wrap section" aria-labelledby="ai">
      <h2 id="ai" className="section-title">How I use AI</h2>
      <p className="lead">I match how much I delegate to how much is at stake.</p>
      <div className="columns modes">
        <div className="mode">
          <div>
            <h3>At GoDaddy, I approve every change</h3>
            <p className="mode__context">An established codebase, where a mistake is costly.</p>
          </div>
          <ul>
            <li>I plan first and teach the AI how the system works and why, so it doesn't fill gaps with assumptions.</li>
            <li>It never commits or pushes.</li>
            <li>I review every change, run the tests locally, then commit and push myself.</li>
          </ul>
          <p className="mode__result">I get the speed without adding risk to code other people depend on.</p>
        </div>
        <div className="mode mode--stage">
          <div>
            <h3>On Ramblett, I run a team of agents</h3>
            <p className="mode__context">My own product, built from nothing.</p>
          </div>
          <ul>
            <li>I acted as CTO: I decided what to build, what to charge and what to leave out.</li>
            <li>I set the rules and standards, and the agents built in parallel.</li>
            <li>
              A large test suite, independent reviews, release gates on real device sizes and spending limits kept it
              safe.
            </li>
          </ul>
          <p className="mode__result">I ship what one engineer normally couldn't, at a quality I'd sign.</p>
        </div>
      </div>
      <div className="ai-flow"><AgentFlow /></div>
      <a className="tap link-strong ai-link" href="/ramblett/build/">See the system I built to run the agents</a>
    </section>
  );
}

const GODADDY = [
  {
    title: 'Customer-facing website',
    text: "I build and maintain it across React and the Node.js server layer that renders its content. I'm on its on-call rotation.",
    result: 'It serves three brands, GoDaddy, Afternic and 123 Reg, from shared components.'
  },
  {
    title: 'Domain product page',
    text: 'I rebuilt the gTLD page and extended the domain availability and purchase integrations.',
    result: 'It now runs on the shared component library.'
  },
  {
    title: 'Release automation',
    text: 'I built the system that turns each component library release into a checked pull request on the website.',
    result: 'A typical library release now merges into the site in about a day, down from 2.8 days. Since May 2026, 39 automated updates have merged.'
  }
];

function GoDaddy() {
  return (
    <section className="wrap section" aria-labelledby="godaddy">
      <h2 id="godaddy" className="section-title">GoDaddy</h2>
      <p className="godaddy__roles">
        Software Development Engineer II since January 2025. Software Development Engineer from July 2022.
      </p>
      <div>
        {GODADDY.map(({ title, text, result }) => (
          <div className="row godaddy__row" key={title}>
            <div>
              <h3 className="item-title">{title}</h3>
              <p>{text}</p>
            </div>
            <p className="godaddy__result">{result}</p>
          </div>
        ))}
      </div>
      <ReleaseSteps />
    </section>
  );
}

function OtherWork() {
  return (
    <section className="wrap section" aria-labelledby="other">
      <div className="other__head">
        <h2 id="other" className="section-title">Other work</h2>
        <a className="tap link-strong" href="/work/">See the Work page</a>
      </div>
      <ul className="rows columns other__list">
        <li>
          <Shot name="rightToLeft" shape="thumb" />
          <div>
            <h3>Right-to-left layout</h3>
            <p>Shared GoDaddy components that read in either direction</p>
          </div>
        </li>
        <li>
          <div>
            <h3>Internal store app</h3>
            <p>Sign-up to checkout, for Verizon through Revature</p>
          </div>
        </li>
      </ul>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Ramblett />
      <HowIUseAi />
      <GoDaddy />
      <MimiMoney />
      <OtherWork />
    </>
  );
}
