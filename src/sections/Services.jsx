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

  const step = (dir) => {
    const el = track.current;
    const card = el?.querySelector('li');
    if (!card) return;
    el.scrollBy({ left: dir * card.offsetWidth, behavior: 'smooth' });
  };

  return (
    <section id="services" className="scroll-mt-20 overflow-hidden bg-charcoal-900 py-28 text-ivory lg:py-40">
      <div className="container-site">
        {/* Heading */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow !text-[0.8rem] text-ivory/70"><span className="text-green">03</span>Our Services</span>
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
        <Reveal className="relative mt-20 md:px-20">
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
            className="-mx-px flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain border-l border-ivory/10 [scrollbar-width:none] focus-visible:outline-offset-8 [&::-webkit-scrollbar]:hidden"
          >
            {services.map((s, i) => (
              <li
                key={s.title}
                className="group relative w-[85%] shrink-0 snap-start border-y border-r border-ivory/10 sm:w-[46%] lg:w-[31%] xl:w-[29%]"
              >
                <div className="relative z-10 flex h-full min-h-[340px] flex-col p-9 lg:min-h-[400px] lg:p-11">
                  <span className="font-display text-xl text-green transition-colors duration-500 group-hover:text-charcoal-900">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-auto font-display text-[2rem] leading-[1.05] transition-colors duration-500 group-hover:text-charcoal-900 lg:text-[2.5rem]">
                    {s.title}
                  </h3>
                  <p className="mt-5 text-[1rem] leading-relaxed text-ivory/65 transition-colors duration-500 group-hover:text-charcoal-900/80 lg:text-[1.08rem]">
                    {s.text}
                  </p>
                </div>
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-green transition-transform duration-700 ease-lux group-hover:scale-y-100" />
              </li>
            ))}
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

          <Link to="/contact" className="btn btn-outline-light self-start sm:self-auto">
            <span>Discuss Your Project</span>
            <Arrow className="btn-arrow h-3 w-6" />
          </Link>
        </div>
      </div>
    </section>
  );
}
