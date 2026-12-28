import React from 'react';
import AgentFlow from '../components/AgentFlow.jsx';
import './Build.scss';

const ROLES = [
  ['I decided', [
    'What to build, charge for and leave out',
    'How every screen looks',
    'The architecture and privacy rules',
    'What good enough means, and what ships'
  ]],
  ['Agents did', [
    'Wrote the code from my briefs',
    'Wrote and ran the tests',
    'Reviewed the work independently'
  ]],
  ['Gates stopped', [
    'Bug fixes without a failing test first',
    'AI changes that missed the accuracy or cost bar',
    'Spending past a fixed daily limit'
  ]]
];

const NUMBERS = [
  ['3,200+', 'commits in about six weeks, October to November 2026'],
  ['397', 'example captures that every change to the AI is tested on'],
  ['17', 'pass-or-fail checks on accuracy, speed and cost before release']
];

const PARTS = [
  ['Agent roles', 'Intern, junior, senior and an independent, read-only reviewer. Each has its own model, tools and limits.'],
  ['Bug reports from screenshots', 'A skill turns my screenshots and a few words into a filed, labelled report.'],
  ['Session briefing', 'A hook gives every new agent session the open work nobody has triaged yet.'],
  ['Safety guard', 'It blocks dangerous commands and edits to protected files.'],
  ['Release gate', 'One command runs every test tier on web and on real device sizes. It refuses a store build unless every device passed on that exact commit.'],
  ['Test protection', "A check flags any change that loosens a test, so an agent can't pass by weakening one."],
  ['Written protocol', 'Every agent gets the rules and a brief before it starts.']
];

const HARD = [
  ['Staying up when an AI provider goes down', 'After a live outage I separated provider failures from bad input. Captures now wait and retry, and a second provider can take over.'],
  ['Good answers at a low cost', 'A fast, cheap model goes first and a stronger one steps in only when the answer is weak. No change ships if the average test capture costs more than $0.0005.'],
  ['Never losing a thought', "Every capture gets its ID on the device, so a retry can't create a duplicate and a dropped connection can't lose it."]
];

export default function Build() {
  return (
    <>
      <section className="wrap build-head">
        <a className="tap link-strong" href="/ramblett/">Back to Ramblett</a>
        <h1 className="page-title">I led it. AI agents built it.</h1>
        <p className="intro">
          I acted as founder and CTO. I decided what to build, what to charge and what to leave out, and the agents built
          in parallel.
        </p>
      </section>

      <section className="wrap who" aria-label="Who did what">
        <div className="columns who__roles">
          {ROLES.map(([title, items]) => (
            <div key={title}>
              <h2>{title}</h2>
              <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
        <dl className="columns who__numbers">
          {NUMBERS.map(([number, label]) => (
            <div key={number}>
              <dt>{label}</dt>
              <dd>{number}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap section" aria-labelledby="system">
        <h2 id="system" className="section-title system__title">The system I built to run AI agents</h2>
        <p className="soft system__intro">Seven parts let agents work in parallel without lowering the bar.</p>
        <AgentFlow />
        <ul className="rows system__parts">
          {PARTS.map(([title, text]) => (
            <li className="row" key={title}>
              <h3 className="item-title">{title}</h3>
              <p className="soft">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section" aria-labelledby="hard">
        <div className="split">
          <h2 id="hard" className="section-title">What was hard</h2>
          <div className="hard">
            {HARD.map(([title, text]) => (
              <div key={title}>
                <h3 className="item-title">{title}</h3>
                <p className="soft">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
