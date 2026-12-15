import { Link } from 'react-router-dom';
import { featured } from '../content/site.js';
import { Reveal, RevealImage, SectionHeading } from '../components/ui.jsx';

// One clean row of landscape cards, aligned along the top.

export default function Featured() {
  return (
    <section id="work" className="relative overflow-hidden bg-ivory-50 py-20 lg:py-28">
      {/* Brand-mark watermark, centred behind the section */}
      <img
        src="/brand/mark.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[60%] -translate-x-1/2 -translate-y-1/2 select-none opacity-[0.1] lg:h-[88%]"
      />
      <div className="container-site relative">
        <SectionHeading
          eyebrow="Featured Work"
          title={<>A Glimpse of Our <br className="hidden md:block" />Creative Work</>}
          intro="Brand identities, publications, illustration and campaigns — work we are proud to put our name to."
        />

        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-10">
          {featured.map((item, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <Link to={item.to} className="group block" aria-label={`${item.title} — ${item.category}`}>
                <div className="relative">
                  <RevealImage
                    src={item.image}
                    alt=""
                    className="aspect-[3/2]"
                    imgClassName="transition-transform duration-[1.6s] ease-lux group-hover:scale-[1.05]"
                  />
                  <div className="pointer-events-none absolute inset-0 grid place-items-center">
                    <span className="grid h-28 w-28 scale-50 place-items-center rounded-full bg-ivory/95 text-[0.8rem] font-medium uppercase tracking-[0.2em] text-charcoal opacity-0 backdrop-blur transition-all duration-700 ease-lux group-hover:scale-100 group-hover:opacity-100">
                      View
                    </span>
                  </div>
                </div>
                <div className="mt-6 border-t border-charcoal/10 pt-5">
                  <h3 className="font-display text-[1.7rem] leading-[1.05] text-charcoal transition-colors duration-500 group-hover:text-green-deep">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[0.85rem] uppercase tracking-[0.2em] text-stone">{item.category}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
