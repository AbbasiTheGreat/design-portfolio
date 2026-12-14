import { Link } from 'react-router-dom';
import { featured } from '../content/site.js';
import { Arrow, Reveal, RevealImage, SectionHeading } from '../components/ui.jsx';

// Editorial, asymmetric layout: alternating wide/narrow columns with offsets.
const layout = [
  'lg:col-span-7',
  'lg:col-span-5 lg:mt-40',
  'lg:col-span-5 lg:-mt-24',
  'lg:col-span-7 lg:mt-16',
];
const ratios = ['aspect-[4/5] lg:aspect-[6/5]', 'aspect-[4/5]', 'aspect-[4/5]', 'aspect-[4/5] lg:aspect-[6/5]'];

export default function Featured() {
  return (
    <section id="work" className="bg-ivory-50 py-28 lg:py-40">
      <div className="container-site">
        <SectionHeading
          number="01"
          eyebrow="Featured Work"
          title={<>A Selection of Ideas <br className="hidden md:block" />Brought to Life</>}
          intro="Brand identities, publications, illustration and campaigns — a glimpse of the work we are proud to put our name to."
        />

        <div className="mt-20 grid gap-x-10 gap-y-16 lg:mt-28 lg:grid-cols-12 lg:gap-x-16">
          {featured.map((item, i) => (
            <Reveal key={i} className={layout[i % layout.length]} delay={(i % 2) * 0.1}>
              <Link to={item.to} className="group block" aria-label={`${item.title} — ${item.category}`}>
                <div className="relative">
                  <RevealImage
                    src={item.image}
                    alt=""
                    className={ratios[i % ratios.length]}
                    imgClassName="transition-transform duration-[1.6s] ease-lux group-hover:scale-[1.05]"
                  />
                  <div className="pointer-events-none absolute inset-0 grid place-items-center">
                    <span className="grid h-28 w-28 scale-50 place-items-center rounded-full bg-ivory/95 text-[0.8rem] font-medium uppercase tracking-[0.2em] text-charcoal opacity-0 backdrop-blur transition-all duration-700 ease-lux group-hover:scale-100 group-hover:opacity-100">
                      View
                    </span>
                  </div>
                </div>
                <div className="mt-6 flex items-start justify-between gap-6 border-t border-charcoal/10 pt-5">
                  <div>
                    <h3 className="font-display text-[1.7rem] leading-[1.05] text-charcoal transition-colors duration-500 group-hover:text-green-deep">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[0.85rem] uppercase tracking-[0.2em] text-stone">{item.category}</p>
                  </div>
                  <span className="font-display text-lg text-charcoal/30">{String(i + 1).padStart(2, '0')}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-24 flex flex-col items-center gap-6 text-center">
          <p className="max-w-md text-[1rem] text-charcoal/60">There is more where this came from.</p>
          <Link to="/portfolio" className="btn btn-dark">
            <span>See All Our Projects</span>
            <Arrow className="btn-arrow h-3 w-6" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
