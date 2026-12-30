import React from 'react';
import { GITHUB } from '../lib/site.js';

const PROJECTS = [
  {
    name: 'green-but-broken',
    text: 'Fourteen bugs that green tests miss when coding agents write the code. Each has a small example to run and the cheap check that catches it.',
    result: 'Collected while building Ramblett with agents.'
  },
  {
    name: 'cheapest-that-passes',
    text: 'Finds the cheapest AI model that gets your own examples right, says when a score could be luck, and gives you the code to use it.',
    result: 'One JSON file and no dependencies.'
  }
];

export default function OpenSource() {
  return (
    <div>
      {PROJECTS.map(({ name, text, result }) => (
        <div className="row godaddy__row" key={name}>
          <div>
            <h3 className="item-title"><a href={`${GITHUB}/${name}`}>{name}</a></h3>
            <p>{text}</p>
          </div>
          <p className="godaddy__result">{result}</p>
        </div>
      ))}
    </div>
  );
}
