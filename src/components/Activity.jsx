import React from 'react';
import activity from '../data/activity.json';
import { GITHUB } from '../lib/site.js';
import './Activity.scss';

const number = (n) => n.toLocaleString('en-US');

/** The last 30 days on GitHub as small bars. scripts/activity.mjs brings the numbers with every deploy, once a day. */
export default function Activity() {
  const { days = [], month, year } = activity;
  if (!days.length || !year) return null;
  const most = Math.sqrt(Math.max(...days, 1));
  return (
    <div className="activity">
      <svg className="activity__bars" viewBox="0 0 300 40" preserveAspectRatio="none" role="img" aria-label={`The last 30 days on GitHub: ${number(month)} contributions`}>
        {days.map((n, i) => {
          const height = n ? 6 + 34 * (Math.sqrt(n) / most) : 3;
          return <rect key={i} x={i * 10 + 1} y={40 - height} width="7" height={height} rx="2" style={{ '--i': i }} className={n ? undefined : 'activity__none'} />;
        })}
      </svg>
      <p>
        <strong>{number(year)} contributions</strong> on <a href={GITHUB}>GitHub</a> in the last 12 months. Most of them
        are Ramblett, where I direct the agents that write the code.
      </p>
    </div>
  );
}
