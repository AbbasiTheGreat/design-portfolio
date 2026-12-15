import { useState } from 'react';

export function CameraIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h2.3l1.4-2h7.6l1.4 2h2.3A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z" />
      <circle cx="12" cy="13" r="3.5" />
    </svg>
  );
}

const pill =
  'flex items-center gap-2 rounded-full bg-charcoal-900/80 px-4 py-2 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ivory shadow-lg backdrop-blur transition-colors hover:bg-green hover:text-charcoal-900';

/**
 * Illustrated map with an optional "camera tour": a slow drone-style pan that
 * glides into different regions and pulls back out. The map stays still until
 * the Camera Tour button is pressed (or the viewer was opened from a tile's
 * Camera Tour button — `autoStart`). The image is clipped to its own frame,
 * so zooming never spills outside it. Reduced-motion visitors see the full map.
 */
export default function MapTour({ src, alt, autoStart = false }) {
  const [touring, setTouring] = useState(autoStart);
  const [paused, setPaused] = useState(false);

  const stop = () => {
    setTouring(false);
    setPaused(false);
  };

  return (
    <div className="relative max-h-full max-w-full overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
      <img
        src={src}
        alt={alt}
        className={`block max-h-[calc(100svh-8rem)] max-w-full object-contain ${touring ? 'map-tour' : ''}`}
        style={{ animationPlayState: paused ? 'paused' : 'running' }}
      />

      {/* Controls, top right */}
      <div className="absolute right-3 top-3 flex gap-2">
        {touring ? (
          <>
            <button type="button" onClick={() => setPaused((p) => !p)} className={pill}>
              <span className={`h-2 w-2 rounded-full ${paused ? 'bg-ivory/50' : 'animate-pulse bg-green'}`} />
              {paused ? 'Resume' : 'Pause'}
            </button>
            <button type="button" onClick={stop} className={pill}>
              Full map
            </button>
          </>
        ) : (
          <button type="button" onClick={() => setTouring(true)} className={pill}>
            <CameraIcon />
            Camera Tour
          </button>
        )}
      </div>
    </div>
  );
}
