import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { stats } from '../content/site.js';

function Counter({ value, suffix, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 2.2,
      delay,
      ease: [0.16, 1, 0.3, 1], // fast start, long soft landing
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value, delay]);

  return (
    // The invisible final value reserves the width, so the layout never jiggles while counting.
    <span ref={ref} className="relative inline-grid font-display text-[clamp(2.6rem,4.4vw,4rem)] leading-none text-charcoal">
      <span className="invisible col-start-1 row-start-1">{value}{suffix}</span>
      <span className="col-start-1 row-start-1 text-center" aria-hidden="true">
        {n}
        <span className="text-green">{suffix}</span>
      </span>
    </span>
  );
}

export default function Stats() {
  return (
    <section aria-label="Our work in numbers" className="border-b border-charcoal/10 bg-ivory-100">
      <div className="container-site">
        {/* 1px gaps over a tinted background = hairline dividers between cells
            at every breakpoint (6 items fill full rows at 2, 3 and 6 columns). */}
        <ul className="grid grid-cols-2 gap-px bg-charcoal/10 md:grid-cols-3 xl:grid-cols-6">
          {stats.map((s, i) => (
            <li
              key={s.label}
              aria-label={`${s.value}${s.suffix} ${s.label}`}
              className="flex flex-col items-center justify-start bg-ivory-100 px-4 py-10 text-center lg:py-14"
            >
              <Counter value={s.value} suffix={s.suffix} delay={(i % 6) * 0.08} />
              <span className="mt-4 max-w-[14rem] text-[1rem] font-normal leading-snug text-charcoal/80 lg:text-[1.1rem]">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
