import React from 'react';
import { shots } from '../lib/shots.js';
import './Shot.scss';

const url = (file, type) => `/shots/${file}.${type}`;

const sources = ({ width, half }, file, type) => (half
  ? { srcSet: `${url(`${file}-half`, type)} ${width / 2}w, ${url(file, type)} ${width}w`, sizes: '(max-width: 1160px) 92vw, 1064px' }
  : { srcSet: url(file, type) });

/**
 * A picture from lib/shots.js. It follows the page theme, or stays on one with
 * `theme`. The hidden theme's picture is lazy, so browsers don't download it.
 */
export default function Shot({ name, shape = 'phone', theme, className = '' }) {
  const shot = shots[name];
  if (!shot) return null;

  const versions = shot.any
    ? [['', shot.any]]
    : (theme ? [['', shot[theme]]] : [['only-light', shot.light], ['only-dark', shot.dark]]);

  return (
    <span className={`shot shot--${shape} ${className}`}>
      {versions.map(([visibility, file]) => (
        <picture key={file} className={visibility}>
          <source {...sources(shot, file, 'avif')} type="image/avif" />
          <source {...sources(shot, file, 'webp')} type="image/webp" />
          <img src={url(file, 'jpg')} width={shot.width} height={shot.height} alt={shot.alt} loading="lazy" decoding="async" />
        </picture>
      ))}
    </span>
  );
}
