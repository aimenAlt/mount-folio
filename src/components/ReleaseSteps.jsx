import React, { useEffect, useRef, useState } from 'react';
import useAutoplay from '../hooks/useAutoplay.js';
import './ReleaseSteps.scss';

// [step, a person does it by hand, a person does it when automated]
const STEPS = [
  ['Release goes out', false, false],
  ['Find the new versions', true, false],
  ['Match packages that go together', true, false],
  ['Update the versions', true, false],
  ['Rebuild the lockfile', true, false],
  ['Open the pull request', true, false],
  ['Run the checks', false, false],
  ['Review and merge', true, true]
];
const PERSON_MS = 1100;
const SYSTEM_MS = 360;
const REST_MS = 2600;

const STILL = [-1, -1];

function progress(at, step) {
  if (at < 0) return '';
  if (step < at) return 'is-done';
  return step === at ? 'is-now' : 'is-waiting';
}

function Person() {
  return (
    <span className="steps__person">
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#141830" strokeWidth="2" strokeLinecap="round">
        <circle cx="9" cy="5.5" r="3" />
        <path d="M3 16c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
      </svg>
    </span>
  );
}

const System = () => <span className="steps__system" />;

export default function ReleaseSteps() {
  const chart = useRef(null);
  const { on, running, toggle } = useAutoplay(chart, 0.3);
  const [at, setAt] = useState(STILL); // current step in [By hand, Automated]

  useEffect(() => {
    if (!running) return undefined;
    const timers = [];
    const advance = (lane, step) => {
      timers[lane] = setTimeout(() => {
        setAt((was) => was.map((value, i) => (i === lane ? step + 1 : value)));
        if (step < STEPS.length - 1) advance(lane, step + 1);
        else if (lane === 0) timers[0] = setTimeout(play, REST_MS); // by hand always finishes last
      }, STEPS[step][lane + 1] ? PERSON_MS : SYSTEM_MS);
    };
    const play = () => {
      setAt([0, 0]);
      advance(0, 0);
      advance(1, 0);
    };
    play();
    return () => timers.forEach(clearTimeout);
  }, [running]);

  // Paused shows the whole chart at full strength, not a half-finished run.
  const [byHand, automated] = on ? at : STILL;

  return (
    <figure className="steps">
      <p className="steps__title">For a routine update, six steps used to need a person. Now one does.</p>
      <p className="steps__text">
        The system carries each release across. I kept a person on every merge on purpose, and an engineer steps in when
        the site's own code has to change.
      </p>
      <div
        ref={chart}
        className="steps__chart"
        role="img"
        aria-label="The same eight release steps, two ways. By hand, a person finds the new versions, matches packages that go together, updates versions, rebuilds the lockfile, opens the pull request, and reviews and merges. Automated, a person only reviews and merges."
      >
        <div />
        <div className="steps__lane">By hand</div>
        <div className="steps__lane">Automated</div>
        {STEPS.map(([name, personByHand, personAutomated], i) => (
          <React.Fragment key={name}>
            <div className="steps__name">{name}</div>
            <div className={`steps__stop ${progress(byHand, i)}`}>{personByHand ? <Person /> : <System />}</div>
            <div className={`steps__stop ${progress(automated, i)}`}>{personAutomated ? <Person /> : <System />}</div>
          </React.Fragment>
        ))}
      </div>
      <figcaption className="steps__key">
        <button type="button" className="steps__toggle needs-js" onClick={toggle}>
          {on ? 'Pause animation' : 'Play animation'}
        </button>
        <span className="steps__key-item"><Person />A person does this</span>
        <span className="steps__key-item"><System />The system does this</span>
        <span>An illustration, not measured time.</span>
      </figcaption>
    </figure>
  );
}
