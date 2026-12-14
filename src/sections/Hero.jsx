import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { heroSlides } from '../content/site.js';
import { Arrow } from '../components/ui.jsx';

const ease = [0.22, 1, 0.36, 1];
const DURATION = 7000;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = heroSlides[index];
  const total = heroSlides.length;

  const go = useCallback((dir) => setIndex((i) => (i + dir + total) % total), [total]);

  useEffect(() => {
    if (paused || total < 2) return;
    const t = setTimeout(() => go(1), DURATION);
    return () => clearTimeout(t);
  }, [index, paused, go, total]);

  return (
    <section
      className="relative h-[100svh] min-h-[640px] overflow-hidden bg-charcoal-900 text-ivory"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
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
          transition={{ duration: 1.6, ease }}
        >
          <motion.img
            src={slide.image}
            alt=""
            className="h-full w-full object-cover"
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: DURATION / 1000 + 2, ease: 'linear' }}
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
            <motion.span
              className="eyebrow text-ivory/70"
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -10 } }}
              transition={{ duration: 0.9, ease }}
            >
              {slide.eyebrow}
            </motion.span>

            {/* flex column: stops the line masks' negative margins from collapsing */}
            <h1 className="heading-xl mt-8 flex flex-col">
              {slide.title.map((line, i) => (
                // Padding + equal negative margin: room for ascenders/descenders
                // inside the reveal mask without adding space between lines.
                <span key={line} className="-my-[0.12em] block overflow-hidden py-[0.12em]">
                  <motion.span
                    className="block"
                    variants={{ hidden: { y: '110%' }, show: { y: 0 }, exit: { y: '-110%' } }}
                    transition={{ duration: 1.1, ease, delay: 0.1 + i * 0.12 }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div
              className="mt-8 flex items-center gap-5"
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1 }, exit: { opacity: 0 } }}
              transition={{ duration: 1, ease, delay: 0.45 }}
            >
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

      {/* Slide controls */}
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

          <div className="ml-auto flex items-center gap-6">
            <span className="font-display text-lg tabular-nums">
              {String(index + 1).padStart(2, '0')}
              <span className="text-ivory/40"> / {String(total).padStart(2, '0')}</span>
            </span>
            <span className="relative hidden h-px w-24 bg-ivory/20 sm:block">
              <motion.span
                key={`${index}-${paused}`}
                className="absolute inset-y-0 left-0 bg-green"
                initial={{ width: '0%' }}
                animate={{ width: paused ? '0%' : '100%' }}
                transition={{ duration: paused ? 0 : DURATION / 1000, ease: 'linear' }}
              />
            </span>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/25 transition-colors hover:border-green hover:bg-green hover:text-charcoal-900">
                <Arrow className="h-2.5 w-5 rotate-180" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next slide" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/25 transition-colors hover:border-green hover:bg-green hover:text-charcoal-900">
                <Arrow className="h-2.5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
