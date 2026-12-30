import React, { useEffect, useRef } from 'react';
import { shots } from '../lib/shots.js';
import './Shot.scss';

const url = (file, type) => `/shots/${file}.${type}`;

const sources = ({ width, half }, file) => (half
  ? { srcSet: `${url(`${file}-half`, 'webp')} ${width / 2}w, ${url(file, 'webp')} ${width}w`, sizes: '(max-width: 1160px) 92vw, 1064px' }
  : { srcSet: url(file, 'webp') });

/** One picture. If a phone can't load or read it, it is asked for once more, as the plain JPEG. */
function Picture({ shot, file, className }) {
  const image = useRef(null);
  const retry = () => {
    const img = image.current;
    if (!img || img.dataset.again) return;
    img.dataset.again = 'yes';
    img.parentNode.querySelectorAll('source').forEach((source) => source.remove());
    img.src = `${url(file, 'jpg')}?again`;
  };
  // It may have failed before React was here to hear of it.
  useEffect(() => {
    const img = image.current;
    if (img?.complete && img.currentSrc && !img.naturalWidth) retry();
  }, []);
  return (
    <picture className={className}>
      <source {...sources(shot, file)} type="image/webp" />
      <img ref={image} src={url(file, 'jpg')} width={shot.width} height={shot.height} alt={shot.alt} loading="lazy" decoding="async" onError={retry} />
    </picture>
  );
}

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
      {versions.map(([visibility, file]) => <Picture key={file} shot={shot} file={file} className={visibility} />)}
    </span>
  );
}
