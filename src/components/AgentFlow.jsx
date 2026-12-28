import React, { useEffect, useRef } from 'react';
import useAutoplay from '../hooks/useAutoplay.js';
import { createAgentFlow } from '../lib/agentFlow.js';
import { onThemeChange } from '../lib/theme.js';
import './AgentFlow.scss';

function paletteReader(element) {
  let palette;
  const read = () => {
    const style = getComputedStyle(element);
    const value = (name) => style.getPropertyValue(`--flow-${name}`).trim();
    palette = { work: value('work'), ship: value('ship'), gate: value('gate'), edge: Number(value('edge')) };
  };
  read();
  return { read, get: () => palette };
}

export default function AgentFlow() {
  const canvas = useRef(null);
  const flow = useRef(null);
  const { on, running, toggle } = useAutoplay(canvas);

  useEffect(() => {
    const palette = paletteReader(canvas.current);
    flow.current = createAgentFlow(canvas.current, palette.get);
    const onResize = () => flow.current.build();
    window.addEventListener('resize', onResize);
    const offTheme = onThemeChange(() => {
      palette.read();
      flow.current.paint();
    });
    return () => {
      window.removeEventListener('resize', onResize);
      offTheme();
    };
  }, []);

  useEffect(() => (running ? flow.current.run() : undefined), [running]);

  return (
    <figure className="flow needs-js">
      <canvas
        ref={canvas}
        className="flow__canvas"
        role="img"
        aria-label="Animation: dots for agents drift side by side to a gate. Some are sent back. The rest pass through and leave in one line."
      />
      <figcaption className="flow__caption">
        <span className="flow__work">Agents work in parallel</span>
        <span className="flow__checks">Checks</span>
        <span className="flow__shipped">Shipped</span>
      </figcaption>
      <button type="button" className="tap flow__toggle" onClick={toggle}>
        {on ? 'Pause animation' : 'Play animation'}
      </button>
    </figure>
  );
}
