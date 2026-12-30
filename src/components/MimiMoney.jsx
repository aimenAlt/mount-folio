import React from 'react';
import { has } from '../lib/shots.js';
import { Clip, ClipButton, useClip } from './Clip.jsx';
import Shot from './Shot.jsx';
import './MimiMoney.scss';

/** The green panel: short on Home, with every screen on Other projects. */
export default function MimiMoney({ full = false }) {
  const clip = useClip();
  if (!has('mimiClip', 'mimiSpending')) return null;
  const Title = full ? 'h2' : 'h3';
  return (
    <div className={`mimi ${full ? 'mimi--full' : ''}`}>
      <div className="mimi__text">
        <Title id="mimi-money" className="stage-title">Mimi Money</Title>
        <p className="mimi__lead">
          Can we buy this? One number answers it: what is safe to spend until payday, after the bills that come first.
        </p>
        <p>
          A private app for my household, on iPhone, Android and the web. I designed it and directed the AI agents that
          built it. The AI sorts purchases and asks when it isn't sure. Tested code does every sum.
        </p>
        <ClipButton clip={clip} />
        <p className="mimi__note">The names and amounts shown are made up.</p>
      </div>
      <div className="mimi__phones">
        <Clip clip={clip} name="mimiClip" className="mimi__clip" />
        <Shot name="mimiSpending" className="mimi__still" />
        {full && <Shot name="mimiQuestions" className="mimi__still" />}
        {full && <Shot name="mimiIous" className="mimi__still" />}
      </div>
    </div>
  );
}
