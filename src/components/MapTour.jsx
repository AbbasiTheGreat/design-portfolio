import { useState } from 'react';

/**
 * "Camera tour" for illustrated maps: a slow, looping drone-style pan that
 * starts on the full map, glides into different regions and pulls back out.
 * The image is clipped to its own frame, so zooming never spills outside it.
 * Hover pauses the tour; buttons pause/resume or show the full map.
 * Visitors with reduced-motion settings just see the full map.
 */
export default function MapTour({ src, alt }) {
  const [hovered, setHovered] = useState(false);
  const [paused, setPaused] = useState(false);
  const [touring, setTouring] = useState(true);

  const running = touring && !paused && !hovered;

  return (
    <div
      className="group relative max-h-full max-w-full overflow-hidden shadow-2xl"
      onClick={(e) => e.stopPropagation()}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={src}
        alt={alt}
        className={`block max-h-[calc(100svh-8rem)] max-w-full object-contain ${touring ? 'map-tour' : ''}`}
        style={{ animationPlayState: running ? 'running' : 'paused' }}
      />

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-charcoal-900/80 to-transparent px-4 pb-4 pt-10 text-ivory">
        <span className="flex items-center gap-2 text-[0.8rem] uppercase tracking-[0.16em]">
          <span className={`h-2 w-2 rounded-full ${running ? 'animate-pulse bg-green' : 'bg-ivory/40'}`} />
          {touring ? (running ? 'Camera tour' : 'Paused') : 'Full map'}
        </span>
        <div className="flex gap-2">
          {touring && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="rounded-full border border-ivory/30 bg-charcoal-900/60 px-4 py-2 text-[0.8rem] uppercase tracking-[0.14em] backdrop-blur transition-colors hover:border-green hover:bg-green hover:text-charcoal-900"
            >
              {paused ? 'Play tour' : 'Pause'}
            </button>
          )}
          <button
            type="button"
            onClick={() => { setTouring((t) => !t); setPaused(false); }}
            className="rounded-full border border-ivory/30 bg-charcoal-900/60 px-4 py-2 text-[0.8rem] uppercase tracking-[0.14em] backdrop-blur transition-colors hover:border-green hover:bg-green hover:text-charcoal-900"
          >
            {touring ? 'Full map' : 'Start tour'}
          </button>
        </div>
      </div>
    </div>
  );
}
