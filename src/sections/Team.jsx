import { team, teamTagline } from '../content/site.js';
import { Reveal, SectionHeading } from '../components/ui.jsx';

function Portrait({ member, className = '' }) {
  return (
    <div className={`group relative overflow-hidden bg-ivory-200 ${className}`}>
      <img
        src={member.photo}
        alt={`${member.name}, ${member.role}`}
        loading="lazy"
        className="h-full w-full object-cover grayscale-[85%] sepia-[18%] transition-all duration-[1.2s] ease-lux group-hover:scale-[1.03] group-hover:grayscale-0 group-hover:sepia-0"
      />
      <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-green transition-transform duration-700 ease-lux group-hover:scale-x-100" />
    </div>
  );
}

export default function Team() {
  const [lead, ...members] = team;

  return (
    <section id="team" className="scroll-mt-20 bg-ivory-50 pt-28 lg:pt-40">
      <div className="container-site">
        <SectionHeading
          number="04"
          eyebrow="Meet Our Creative Team"
          title={<>The People <br className="hidden md:block" />Behind the Work</>}
          intro={teamTagline}
        />
      </div>

      {/* Lead: large editorial split with brand-mark watermark */}
      <div className="relative mt-20 overflow-hidden bg-ivory-100 py-24 lg:mt-24 lg:py-32">
        <img
          src="/brand/mark.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 top-1/2 h-[50%] -translate-y-1/2 select-none opacity-[0.12] md:h-[62%] lg:-right-8 lg:h-[76%]"
        />
        <div className="container-site relative grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <Portrait member={lead} className="aspect-[4/5]" />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <span className="eyebrow !text-[0.9rem] !tracking-[0.18em] text-charcoal/80"><span className="text-green">01</span>{lead.role}</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h3 className="heading-lg mt-6 text-charcoal">{lead.name}</h3>
            </Reveal>
            <Reveal delay={0.15}>
              <span className="mt-10 block h-px w-16 bg-green" />
            </Reveal>
            <Reveal delay={0.2}>
              <blockquote className="mt-10 hyphens-auto text-justify font-sans text-[clamp(1.1rem,1.5vw,1.35rem)] font-light leading-[1.8] text-charcoal/85 [text-align-last:left]">
                <span className="text-green">“</span>{lead.bio}<span className="text-green">”</span>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Rest of the team: portrait, name, role, intro */}
      <div className="container-site grid gap-x-8 gap-y-20 py-24 sm:grid-cols-2 lg:grid-cols-4 lg:py-32">
        {members.map((m, i) => (
          <Reveal key={m.name} delay={i * 0.08}>
            <article>
              <Portrait member={m} className="aspect-[4/5]" />
              <div className="mt-7 border-t border-charcoal/10 pt-6">
                <span className="font-display text-[1rem] text-green-deep">{String(i + 2).padStart(2, '0')}</span>
                <h3 className="mt-2 font-display text-[1.75rem] leading-[1.05] text-charcoal">{m.name}</h3>
                <p className="mt-2 text-[0.85rem] font-medium uppercase tracking-[0.14em] text-charcoal/70">{m.role}</p>
                <blockquote className="mt-5 text-[1.02rem] leading-[1.8] text-charcoal/70">
                  <span className="text-green">“</span>{m.bio}<span className="text-green">”</span>
                </blockquote>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
