import { useState } from 'react';
import { photos, type PhotoEntry, type PhotoKey } from '../data/photos';

interface Props { name: PhotoKey; className?: string; priority?: boolean; sizes?: string; decorative?: boolean }

export function Photo({ name, className = '', priority, sizes, decorative }: Props) {
  const p: PhotoEntry = photos[name];
  const [failed, setFailed] = useState(false);
  if (!p.src || failed) {
    return (
      <div className={`photo photo--empty ${className}`} {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': `${p.alt} (fotografía pendiente)` })}>
        <div className="photo__media">
          <span className="photo__tag">Foto pendiente</span>
          <span className="photo__brief">{p.brief}</span>
        </div>
      </div>
    );
  }
  return (
    <div className={`photo ${className}`}>
      <img className="photo__media" src={`${p.src}-800.webp`} srcSet={`${p.src}-800.webp 800w, ${p.src}-1600.webp 1600w`}
        alt={decorative ? '' : p.alt} sizes={sizes ?? '(max-width: 600px) 50vw, 33vw'}
        loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async"
        style={{ objectPosition: p.focus }} onError={() => setFailed(true)} />
    </div>
  );
}
