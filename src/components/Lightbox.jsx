import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { categoryName } from '../content/portfolio.js';
import { Arrow } from './ui.jsx';
import MapTour from './MapTour.jsx';

const ease = [0.22, 1, 0.36, 1];

export default function Lightbox({ items, index, tour = false, onClose, onIndex }) {
  const open = index !== null;
  const item = open ? items[index] : null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onIndex((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, index, items.length, onClose, onIndex]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col bg-charcoal-900/95 text-ivory backdrop-blur"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease }}
          role="dialog"
          aria-modal="true"
          aria-label="Project viewer"
        >
          <div className="flex items-center justify-between px-5 py-5 sm:px-8">
            <span className="eyebrow text-ivory/60">{categoryName(item.category)}</span>
            <div className="flex items-center gap-6">
              <span className="font-display tabular-nums text-ivory/70">
                {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <button type="button" onClick={onClose} className="relative h-11 w-11" aria-label="Close viewer" autoFocus>
                <span className="absolute left-2 top-1/2 block h-px w-7 rotate-45 bg-current" />
                <span className="absolute left-2 top-1/2 block h-px w-7 -rotate-45 bg-current" />
              </button>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-24" onClick={onClose}>
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                className="flex h-full w-full items-center justify-center"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease }}
              >
                {item.type === 'video' ? (
                  <video
                    src={item.video}
                    poster={item.src}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-full max-w-full shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                  />
                ) : item.category === 'illustrated-maps' ? (
                  <MapTour src={item.full} alt={`${categoryName(item.category)} project`} autoStart={tour} />
                ) : (
                  <img
                    src={item.full}
                    alt={`${categoryName(item.category)} project`}
                    className="max-h-full max-w-full object-contain shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); onIndex((index - 1 + items.length) % items.length); }}
                  aria-label="Previous"
                  className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-ivory/25 bg-charcoal-900/60 transition-colors hover:border-green hover:bg-green hover:text-charcoal-900 sm:left-8"
                >
                  <Arrow className="h-2.5 w-5 rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); onIndex((index + 1) % items.length); }}
                  aria-label="Next"
                  className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-ivory/25 bg-charcoal-900/60 transition-colors hover:border-green hover:bg-green hover:text-charcoal-900 sm:right-8"
                >
                  <Arrow className="h-2.5 w-5" />
                </button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
