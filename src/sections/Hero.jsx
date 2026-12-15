import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { heroSlides } from '../content/site.js';
import { Arrow } from '../components/ui.jsx';

const ease = [0.22, 1, 0.36, 1];
// The banner title changes every 2.7 seconds (client request).
const DURATION = 2700;

// Quick in/out so each title is fully readable for most of its 2.7 s.
const lineVariants = (i) => ({
  hidden: { y: '110%' },
  show: { y: 0, transition: { duration: 0.75, ease, delay: 0.05 + i * 0.08 } },
  exit: { y: '-110%', transition: { duration: 0.35, ease: 'easeIn' } },
});
const fadeVariants = (delay = 0) => ({
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease, delay } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.3, ease: 'easeIn' } },
});

export default function Hero() {
  const [index, setIndex] = useState(0);
  const slide = heroSlides[index];
  const total = heroSlides.length;

  const go = useCallback((dir) => setIndex((i) => (i + dir + total) % total), [total]);

  // Restarts after every change, so a manual arrow click gets a full 2.7 s too.
  useEffect(() => {
    if (total < 2) return;
    const t = setTimeout(() => go(1), DURATION);
    return () => clearTimeout(t);
  }, [index, go, total]);

  return (
    <section
      className="relative h-[100svh] min-h-[640px] overflow-hidden bg-charcoal-900 text-ivory"
      aria-roledescription="carousel"
      aria-label="Featured highlights"
    >
      {/* Background banner (DUMMY artwork — see content/site.js) */}
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.image}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease }}
        >
          <motion.img
            src={slide.image}
            alt=""
            className="h-full w-full object-cover"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: DURATION / 1000 + 1.5, ease: 'linear' }}
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900/90 via-charcoal-900/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-charcoal-900/80 to-transparent" />

      {/* Oversized brand mark, right side */}
      <motion.img
        src="/brand/mark.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] top-1/2 hidden h-[58vh] max-h-[560px] -translate-y-1/2 opacity-[0.16] mix-blend-screen lg:block"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 0.16, y: 0 }}
        transition={{ duration: 2, ease, delay: 0.4 }}
      />

      <div className="container-site relative flex h-full flex-col justify-center pt-24">
        <AnimatePresence mode="wait">
          <motion.div key={index} className="max-w-3xl" initial="hidden" animate="show" exit="exit">
            <motion.span className="eyebrow text-ivory/70" variants={fadeVariants(0)}>
              {slide.eyebrow}
            </motion.span>

            {/* flex column: stops the line masks' negative margins from collapsing */}
            <h1 className="heading-xl mt-8 flex flex-col">
              {slide.title.map((line, i) => (
                // Padding + equal negative margin: room for ascenders/descenders
                // inside the reveal mask without adding space between lines.
                <span key={line} className="-my-[0.12em] block overflow-hidden py-[0.12em]">
                  <motion.span className="block" variants={lineVariants(i)}>
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div className="mt-8 flex items-center gap-5" variants={fadeVariants(0.25)}>
              <span className="h-px w-14 bg-green" />
              <p className="font-display text-[clamp(1.35rem,2.4vw,2rem)] text-green-light">{slide.subtitle}</p>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <motion.div
          className="mt-12 flex flex-wrap items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.7 }}
        >
          <Link to="/portfolio" className="btn btn-light">
            <span>See What We Create</span>
            <Arrow className="btn-arrow h-3 w-6" />
          </Link>
        </motion.div>
      </div>

      {/* Scroll cue + slide arrows */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="container-site flex items-center justify-between gap-6 pb-8">
          <div className="hidden items-center gap-3 text-[0.8rem] uppercase tracking-[0.3em] text-ivory/50 sm:flex">
            <span className="relative block h-10 w-px overflow-hidden bg-ivory/20">
              <motion.span
                className="absolute inset-x-0 top-0 h-1/2 bg-ivory"
                animate={{ y: ['-100%', '200%'] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
            Scroll
          </div>

          <div className="ml-auto flex gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/25 transition-colors hover:border-green hover:bg-green hover:text-charcoal-900">
              <Arrow className="h-2.5 w-5 rotate-180" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next slide" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/25 transition-colors hover:border-green hover:bg-green hover:text-charcoal-900">
              <Arrow className="h-2.5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
