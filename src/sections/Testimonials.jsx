import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { testimonials } from '../content/site.js';
import { Arrow, Reveal } from '../components/ui.jsx';

const ease = [0.22, 1, 0.36, 1];

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4 0-3.2-1.95-3.2s-2.25 1.52-2.25 3.1V21H9z" />
    </svg>
  );
}

export default function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const go = (d) => setI((v) => (v + d + testimonials.length) % testimonials.length);
  const initials = t.name.split(' ').map((w) => w[0]).join('').slice(0, 2);

  return (
    <section id="testimonials" className="scroll-mt-20 bg-ivory-100 py-28 lg:py-40">
      <div className="container-site grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <span className="eyebrow text-charcoal/60"><span className="text-green">05</span>Testimonials</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="heading-lg mt-6 text-charcoal">Here’s What Our Clients Say</h2>
          </Reveal>
          <Reveal delay={0.2} className="mt-12 flex items-center gap-6">
            <span className="font-display text-lg tabular-nums text-charcoal">
              {String(i + 1).padStart(2, '0')}
              <span className="text-charcoal/35"> / {String(testimonials.length).padStart(2, '0')}</span>
            </span>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-charcoal/20 transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory">
                <Arrow className="h-2.5 w-5 rotate-180" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-charcoal/20 transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory">
                <Arrow className="h-2.5 w-5" />
              </button>
            </div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-7 lg:col-start-6" aria-live="polite">
          <span className="pointer-events-none absolute -left-2 -top-16 select-none font-display text-[10rem] leading-none text-green/25" aria-hidden="true">“</span>
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.8, ease }}
              className="relative"
            >
              <blockquote className="font-display text-[clamp(1.6rem,2.8vw,2.5rem)] leading-[1.15] text-charcoal">
                {t.quote}
              </blockquote>
              <figcaption className="mt-12 flex items-center gap-5 border-t border-charcoal/10 pt-8">
                {t.photo ? (
                  <img src={t.photo} alt="" className="h-14 w-14 rounded-full object-cover" />
                ) : (
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-charcoal font-display text-lg text-ivory">{initials}</span>
                )}
                <div className="flex-1">
                  <p className="font-medium text-charcoal">{t.name}</p>
                  <p className="text-[1rem] text-stone">{t.role}</p>
                </div>
                {t.linkedin && (
                  <a href={t.linkedin} target="_blank" rel="noreferrer" aria-label={`${t.name} on LinkedIn`} className="grid h-10 w-10 place-items-center rounded-full border border-charcoal/15 text-charcoal transition-colors hover:bg-green hover:text-charcoal-900">
                    <LinkedInIcon />
                  </a>
                )}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
