import { about, brand } from '../content/site.js';
import { Reveal } from '../components/ui.jsx';

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden bg-ivory-100 py-20 lg:py-28">
      {/* Brand-mark watermark, lower right — behind the pillars and closing quote */}
      <img
        src="/brand/mark.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-[4%] h-[28%] select-none opacity-[0.12] md:-right-16 md:h-[40%] lg:-right-10 lg:bottom-[6%] lg:h-[52%]"
      />
      {/* Grid: brand panel (top left), text (right, spans both rows), closing
          quote (under the panel on desktop; last on mobile). */}
      <div className="container-site relative grid gap-16 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:gap-y-14">
        {/* Brand panel */}
        <Reveal className="lg:col-span-5 lg:row-start-1">
          <div className="relative aspect-[4/5] overflow-hidden bg-charcoal-900">
            <img src="/images/dummy/hero-1.svg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
            <img
              src="/brand/mark.png"
              alt=""
              className="absolute left-1/2 top-1/2 h-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-2xl"
            />
            <div className="absolute inset-x-8 bottom-8 flex items-end justify-between text-ivory/70">
              <span className="eyebrow">Design Vision</span>
              <span className="font-display text-[1rem]">Visions into visuals</span>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:row-span-2 lg:row-start-1 lg:pt-6">
          <Reveal>
            <span className="eyebrow eyebrow-lg text-charcoal/75">{about.eyebrow}</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="heading-lg mt-6 text-charcoal">{about.title}</h2>
          </Reveal>
          <Reveal delay={0.15}>
            <span className="mt-10 block h-px w-16 bg-green" />
          </Reveal>
          {/* All text left-aligned and justified (client request) */}
          <div className="mt-10 space-y-6 text-justify text-[1.12rem] leading-[1.85] text-charcoal/75 hyphens-none [text-align-last:left]">
            {about.paragraphs.slice(0, 2).map((p, i) => (
              <Reveal key={i} delay={0.2 + i * 0.1}><p>{p}</p></Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <p className="mt-10 text-justify hyphens-none font-display text-[clamp(1.4rem,2.2vw,1.9rem)] leading-[1.2] text-charcoal [text-align-last:left]">
              {about.paragraphs[2]}
            </p>
          </Reveal>

          <div className="mt-14 grid gap-10 border-t border-charcoal/10 pt-10 sm:grid-cols-3">
            {about.pillars.map((p, i) => (
              <Reveal key={p.title} delay={0.1 * i}>
                <h3 className="font-display text-2xl text-charcoal">{p.title}</h3>
                <p className="mt-2 text-[1rem] leading-relaxed text-charcoal/65">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Closing quote — sits in the space under the brand panel */}
        <Reveal className="lg:col-span-5 lg:col-start-1 lg:row-start-2">
          <blockquote className="font-display text-[clamp(1.8rem,2.6vw,2.5rem)] leading-[1.08] text-charcoal">
            <span className="text-green">“</span>{brand.closingLine}<span className="text-green">”</span>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
