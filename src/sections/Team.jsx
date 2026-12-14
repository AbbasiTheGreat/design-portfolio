import { Link } from 'react-router-dom';
import { team } from '../content/site.js';
import { Arrow, Reveal, SectionHeading } from '../components/ui.jsx';

export default function Team() {
  return (
    <section id="team" className="scroll-mt-20 bg-ivory-50 py-28 lg:py-40">
      <div className="container-site">
        <SectionHeading
          number="04"
          eyebrow="Meet Our Creative Team"
          title={<>The People <br className="hidden md:block" />Behind the Work</>}
          intro="Different minds, unique perspectives, one creative vision."
        />

        <div className="mt-20 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-6">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08}>
              <figure className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-ivory-200">
                  {/* Unified warm monochrome treatment that blooms to colour on hover */}
                  <img
                    src={m.photo}
                    alt={`${m.name}, ${m.role}`}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale-[85%] sepia-[18%] transition-all duration-[1.2s] ease-lux group-hover:scale-[1.04] group-hover:grayscale-0 group-hover:sepia-0"
                  />
                  <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-green transition-transform duration-700 ease-lux group-hover:scale-x-100" />
                </div>
                <figcaption className="mt-5">
                  <h3 className="font-display text-[1.45rem] leading-[1.05] text-charcoal">{m.name}</h3>
                  <p className="mt-2 text-[0.85rem] font-medium uppercase tracking-[0.14em] text-charcoal/70">{m.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 flex justify-center">
          <Link to="/team" className="btn btn-dark">
            <span>Meet the Full Team</span>
            <Arrow className="btn-arrow h-3 w-6" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
