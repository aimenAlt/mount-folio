import React, { useEffect, useRef, useState } from 'react';
import useAutoplay from '../hooks/useAutoplay.js';
import { shots } from '../lib/shots.js';
import { currentTheme, onThemeChange } from '../lib/theme.js';
import Shot from './Shot.jsx';
import './Clip.scss';

/** State for a phone clip. The page places the clip and its button separately. */
export function useClip() {
  const frame = useRef(null);
  return { frame, ...useAutoplay(frame, 0.1) };
}

/** The poster is the base layer. The video only loads once it is allowed to play. */
export function Clip({ clip, name = 'clip', className = '' }) {
  const { frame, on, running } = clip;
  const video = useRef(null);
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    const read = () => setTheme(currentTheme());
    read();
    return onThemeChange(read);
  }, []);

  const started = useRef(false);
  if (running) started.current = true;

  useEffect(() => {
    if (!video.current) return;
    if (running) video.current.play().catch(() => {}); // refused by the browser: the poster stays
    else video.current.pause();
  }, [running, theme]);

  const shot = shots[name];
  const file = shot.any || shot[theme];

  return (
    <div ref={frame} className={`clip ${className}`} data-playing={on}>
      <Shot name={name} />
      {started.current && file && (
        <video key={file} ref={video} src={`/shots/${file}.mp4`} width={shot.width} height={shot.height} muted loop playsInline aria-hidden="true" tabIndex={-1} />
      )}
    </div>
  );
}

export function ClipButton({ clip }) {
  return (
    <button type="button" className="clip-button needs-js" onClick={clip.toggle}>
      {clip.on ? 'Pause clip' : 'Play clip'}
    </button>
  );
}
