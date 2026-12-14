import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { testimonials } from '../content/site.js';
import { Arrow, Reveal } from '../components/ui.jsx';

const ease = [0.22, 1, 0.36, 1];
const AUTOPLAY_MS = 8000;

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4 0-3.2-1.95-3.2s-2.25 1.52-2.25 3.1V21H9z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

// Pick the icon + label from the profile URL.
function socialFor(url) {
  if (/instagram\.com/i.test(url)) return { label: 'Instagram', Icon: InstagramIcon };
  return { label: 'LinkedIn', Icon: LinkedInIcon };
}

function ArrowButton({ dir, onClick, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir < 0 ? 'Previous testimonial' : 'Next testimonial'}
      className={`grid h-12 w-12 shrink-0 place-items-center rounded-full bg-green text-charcoal-900 shadow-sm transition-colors hover:bg-charcoal hover:text-ivory ${className}`}
    >
      <Arrow className={`h-2.5 w-5 ${dir < 0 ? 'rotate-180' : ''}`} />
    </button>
  );
}

function Slide({ t, active }) {
  const initials = t.name.split(' ').map((w) => w[0]).join('').slice(0, 2);
  return (
    <motion.figure
      className="col-start-1 row-start-1 flex flex-col items-center text-center"
      initial={false}
      animate={{ opacity: active ? 1 : 0, y: active ? 0 : 12 }}
      transition={{ duration: 0.7, ease }}
      aria-hidden={!active}
      style={{ pointerEvents: active ? 'auto' : 'none' }}
    >
      {/* Black & white portrait in a brand-green ring */}
      <div className="rounded-full border-[3px] border-green p-1.5">
        {t.photo ? (
          <img
            src={t.photo}
            alt={t.name}
            loading="lazy"
            className="h-36 w-36 rounded-full object-cover grayscale sm:h-44 sm:w-44"
          />
        ) : (
          <span className="grid h-36 w-36 place-items-center rounded-full bg-charcoal font-display text-4xl text-ivory sm:h-44 sm:w-44">
            {initials}
          </span>
        )}
      </div>

      <blockquote className="mt-10 max-w-3xl text-[1.08rem] font-light leading-[1.85] text-charcoal/80 sm:text-[1.2rem]">
        <span className="font-medium text-green">“</span>
        {t.quote}
        <span className="font-medium text-green">”</span>
      </blockquote>

      <figcaption className="mt-8 flex flex-col items-center gap-2">
        <span className="font-display text-[2rem] leading-none text-charcoal sm:text-[2.3rem]">{t.name}</span>
        {t.role && <span className="mt-1 text-[0.95rem] font-medium uppercase tracking-[0.14em] text-charcoal/70 sm:text-[1.05rem]">{t.role}</span>}
        {t.link && (() => {
          const { label, Icon } = socialFor(t.link);
          return (
            <a
              href={t.link}
              target="_blank"
              rel="noreferrer"
              tabIndex={active ? 0 : -1}
              aria-label={`${t.name} on ${label}`}
              title={`${t.name} on ${label}`}
              className="mt-2 grid h-10 w-10 place-items-center rounded-full border border-charcoal/15 text-charcoal transition-colors hover:border-green hover:bg-green hover:text-charcoal-900"
            >
              <Icon />
            </a>
          );
        })()}
      </figcaption>
    </motion.figure>
  );
}

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = testimonials.length;
  const go = useCallback((d) => setI((v) => (v + d + total) % total), [total]);

  useEffect(() => {
    if (paused || total < 2) return;
    const t = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [i, paused, go, total]);

  if (!total) return null;

  return (
    <section id="testimonials" className="relative scroll-mt-20 overflow-hidden bg-ivory-100 py-28 lg:py-40">
      {/* Brand-mark watermark, bleeding off the right edge behind the carousel */}
      <img
        src="/brand/mark.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-[55%] h-[42%] -translate-y-1/2 select-none opacity-[0.12] md:-right-20 md:h-[62%] lg:-right-10 lg:h-[78%]"
      />
      <div className="container-site relative">
        <div className="text-center">
          <Reveal>
            <span className="eyebrow justify-center !text-[1.05rem] text-charcoal/75 sm:!text-[1.15rem]"><span className="text-green">05</span>Testimonials</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="heading-lg mt-6 text-charcoal">Here’s What Our Clients Say</h2>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div
            className="relative mx-auto mt-16 max-w-5xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            aria-roledescription="carousel"
            aria-label="Client testimonials"
          >
            {/* All slides share one grid cell, so the height is the tallest
                quote and the page never jumps when slides change. */}
            <div className="grid px-0 md:px-20" aria-live="polite">
              {testimonials.map((t, idx) => (
                <Slide key={t.name} t={t} active={idx === i} />
              ))}
            </div>

            {total > 1 && (
              <>
                <ArrowButton dir={-1} onClick={() => go(-1)} className="absolute left-0 top-20 hidden md:grid" />
                <ArrowButton dir={1} onClick={() => go(1)} className="absolute right-0 top-20 hidden md:grid" />

                <div className="mt-12 flex items-center justify-center gap-5">
                  <ArrowButton dir={-1} onClick={() => go(-1)} className="md:hidden" />
                  <div className="flex items-center gap-2.5">
                    {testimonials.map((t, idx) => (
                      <button
                        key={t.name}
                        type="button"
                        onClick={() => setI(idx)}
                        aria-label={`Show testimonial from ${t.name}`}
                        aria-current={idx === i}
                        className={`h-2.5 rounded-full transition-all duration-500 ${idx === i ? 'w-8 bg-green' : 'w-2.5 bg-charcoal/20 hover:bg-charcoal/40'}`}
                      />
                    ))}
                  </div>
                  <ArrowButton dir={1} onClick={() => go(1)} className="md:hidden" />
                </div>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
