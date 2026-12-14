import { Link } from 'react-router-dom';
import { services } from '../content/site.js';
import { Arrow, Reveal, SectionHeading } from '../components/ui.jsx';

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-charcoal-900 py-28 text-ivory lg:py-40">
      <div className="container-site">
        <SectionHeading
          dark
          number="03"
          eyebrow="Our Services"
          title="What We Do"
          intro="From strategy to final design, a full range of creative services to bring your vision to life — with the same care at every scale."
        />

        <div className="mt-20 grid border-l border-t border-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08} className="group relative border-b border-r border-ivory/10">
              <div className="relative z-10 flex h-full min-h-[300px] flex-col p-9 lg:p-11">
                <span className="font-display text-sm text-green">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-auto font-display text-[1.9rem] leading-tight transition-colors duration-500 group-hover:text-charcoal-900">
                  {s.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ivory/55 transition-colors duration-500 group-hover:text-charcoal-900/75">
                  {s.text}
                </p>
              </div>
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-green transition-transform duration-700 ease-lux group-hover:scale-y-100" />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 flex justify-end">
          <Link to="/contact" className="btn btn-outline-light">
            <span>Discuss Your Project</span>
            <Arrow className="btn-arrow h-3 w-6" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
