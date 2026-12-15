import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { services } from '../content/site.js';
import { Arrow, Reveal } from '../components/ui.jsx';

export default function Services() {
  const track = useRef(null);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 1);
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft >= max - 4 });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  // Cards are exactly 1 / 2 / 3 per view, so moving by the track's width
  // brings in a whole new set — no part of the previous cards stays visible.
  const step = (dir) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <section id="services" className="relative scroll-mt-20 overflow-hidden bg-charcoal-900 py-20 text-ivory lg:py-28">
      {/* Brand-mark watermark, lower left */}
      <img
        src="/brand/mark.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 bottom-[4%] h-[30%] select-none opacity-[0.1] md:-left-10 md:h-[42%] lg:-left-6 lg:h-[52%]"
      />
      <div className="container-site relative">
        {/* Heading */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow eyebrow-lg text-ivory/75">Our Services</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="heading-lg mt-6">What We Do</h2>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[1.05rem] leading-relaxed text-ivory/70 lg:text-[1.15rem]">
              From strategy to final design, a full range of creative services to bring your vision to life — with the
              same care at every scale.
            </p>
          </Reveal>
        </div>

        {/* Single-row slider: swipe / trackpad / arrow buttons */}
        <Reveal className="relative mt-14 md:px-20 lg:mt-16">
          {/* Side arrows (tablet & desktop) sit in their own gutters beside the
              cards — never on top of them. */}
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous services"
            className={`absolute left-0 top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full bg-green text-charcoal-900 shadow-lg shadow-black/30 transition-all duration-300 hover:bg-ivory md:grid ${
              edges.start ? 'pointer-events-none scale-75 opacity-0' : 'opacity-100'
            }`}
          >
            <Arrow className="h-3 w-6 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next services"
            className={`absolute right-0 top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full bg-green text-charcoal-900 shadow-lg shadow-black/30 transition-all duration-300 hover:bg-ivory md:grid ${
              edges.end ? 'pointer-events-none scale-75 opacity-0' : 'opacity-100'
            }`}
          >
            <Arrow className="h-3 w-6" />
          </button>
          <ul
            ref={track}
            onScroll={measure}
            tabIndex={0}
            aria-label="Our services — scroll sideways to see all"
            className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain border-l border-ivory/10 [scrollbar-width:none] focus-visible:outline-offset-8 [&::-webkit-scrollbar]:hidden"
          >
            {services.map((s) => (
              <li
                key={s.title}
                className="group relative w-full shrink-0 snap-start border-y border-r border-ivory/10 sm:w-1/2 lg:w-1/3"
              >
                {/* Every card uses the same layout, so titles and descriptions
                    start on the same line across the row. */}
                <div className="relative z-10 flex h-full min-h-[320px] flex-col p-9 lg:min-h-[360px] lg:p-11">
                  <span className="block h-px w-10 bg-green transition-colors duration-500 group-hover:bg-charcoal-900" />
                  <h3 className="mt-10 min-h-[3.15em] font-display text-[2rem] leading-[1.05] transition-colors duration-500 group-hover:text-charcoal-900 lg:text-[2.5rem]">
                    {s.title}
                  </h3>
                  <p className="mt-6 text-[1rem] leading-relaxed text-ivory/65 transition-colors duration-500 group-hover:text-charcoal-900/80 lg:text-[1.08rem]">
                    {s.text}
                  </p>
                </div>
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-green transition-transform duration-700 ease-lux group-hover:scale-y-100" />
              </li>
            ))}
            {/* Desktop shows 3 cards per page: this card fills the last page so
                it never has to repeat a service from the page before. */}
            {services.length % 3 !== 0 && (
              <li className="relative hidden shrink-0 snap-start border-y border-r border-ivory/10 lg:block lg:w-1/3">
                <Link to="/#contact" className="group relative flex h-full min-h-[360px] flex-col p-11">
                  <span className="relative z-10 block h-px w-10 bg-green transition-colors duration-500 group-hover:bg-charcoal-900" />
                  <h3 className="relative z-10 mt-10 min-h-[3.15em] font-display text-[2.5rem] leading-[1.05] text-green transition-colors duration-500 group-hover:text-charcoal-900">
                    Have Something Else in Mind?
                  </h3>
                  <span className="relative z-10 mt-6 inline-flex items-center gap-3 text-[0.85rem] font-medium uppercase tracking-[0.2em] text-ivory/80 transition-colors duration-500 group-hover:text-charcoal-900">
                    Let’s Talk <Arrow className="h-3 w-6" />
                  </span>
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-green transition-transform duration-700 ease-lux group-hover:scale-y-100" />
                </Link>
              </li>
            )}
          </ul>
        </Reveal>

        {/* Controls */}
        <div className="mt-12 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-6">
            {/* Bottom arrows on phones only — side arrows take over from tablet up */}
            <div className="flex gap-2 md:hidden">
              <button
                type="button"
                onClick={() => step(-1)}
                disabled={edges.start}
                aria-label="Previous services"
                className="grid h-12 w-12 place-items-center rounded-full border border-ivory/25 transition-colors hover:border-green hover:bg-green hover:text-charcoal-900 disabled:pointer-events-none disabled:opacity-30"
              >
                <Arrow className="h-2.5 w-5 rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                disabled={edges.end}
                aria-label="Next services"
                className="grid h-12 w-12 place-items-center rounded-full border border-ivory/25 transition-colors hover:border-green hover:bg-green hover:text-charcoal-900 disabled:pointer-events-none disabled:opacity-30"
              >
                <Arrow className="h-2.5 w-5" />
              </button>
            </div>
            <span className="relative block h-px w-32 bg-ivory/20 sm:w-48" aria-hidden="true">
              <span
                className="absolute inset-y-0 left-0 bg-green transition-[width] duration-300"
                style={{ width: `${Math.max(progress, 0.08) * 100}%` }}
              />
            </span>
          </div>

          <Link to="/#contact" className="btn btn-outline-light self-start sm:self-auto">
            <span>Discuss Your Project</span>
            <Arrow className="btn-arrow h-3 w-6" />
          </Link>
        </div>
      </div>
    </section>
  );
}
