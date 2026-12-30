import React from 'react';
import { GITHUB } from '../lib/site.js';
import './OpenSource.scss';

const PROJECTS = [
  {
    name: 'green-but-broken',
    text: 'When AI writes the code, it usually writes the tests too, and both can miss the same mistake. Everything says "passed", and the app is still broken. This is a collection of those mistakes, each with a small check that finds it.',
    steps: [
      ['A small, real mistake', 'You tick off a task, rename it and press Undo. The task is back, but the new name is gone.'],
      ['The usual test', 'It ticks the task, presses Undo and sees that it is back. It says "passed".'],
      ['The better check', 'It renames the task in between, as people do. It fails, and says what was lost.']
    ]
  },
  {
    name: 'cheapest-that-passes',
    text: 'The best AI models cost many times more than the small ones, and often a small one is good enough. This finds the cheapest model that gets your own examples right.',
    steps: [
      ['Give it examples', 'A few emails, say, and for each one the answer you expect.'],
      ['It asks several models', 'Each gets the same examples. It compares only the answers that matter to you.'],
      ['It names the cheapest', 'The cheapest one that got them right, what it costs, and the code to use it.']
    ]
  }
];

/** What each project is for, and on its own page how it works, for somebody who doesn't write code. */
export default function OpenSource({ full = false }) {
  return (
    <div className="oss">
      {PROJECTS.map(({ name, text, steps }) => (
        <article className="oss__item" key={name}>
          <h3 className="item-title">{name}</h3>
          <p className="oss__text">{text}</p>
          {full && (
            <ol className="oss__steps">
              {steps.map(([title, line]) => (
                <li key={title}>
                  <strong>{title}</strong>
                  <span>{line}</span>
                </li>
              ))}
            </ol>
          )}
          <a className="tap link-strong" href={`${GITHUB}/${name}`}>See it on GitHub<span className="visually-hidden">: {name}</span></a>
        </article>
      ))}
    </div>
  );
}
