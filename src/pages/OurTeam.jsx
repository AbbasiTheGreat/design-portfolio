import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { team, teamTagline } from '../content/site.js';
import { Arrow, Reveal } from '../components/ui.jsx';

function Portrait({ member, className = '' }) {
  return (
    <div className={`group relative overflow-hidden bg-ivory-200 ${className}`}>
      <img
        src={member.photo}
        alt={`${member.name}, ${member.role}`}
        className="h-full w-full object-cover grayscale-[85%] sepia-[18%] transition-all duration-[1.2s] ease-lux group-hover:scale-[1.03] group-hover:grayscale-0 group-hover:sepia-0"
      />
      <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-green transition-transform duration-700 ease-lux group-hover:scale-x-100" />
    </div>
  );
}

export default function OurTeam() {
  useEffect(() => {
    document.title = 'Our Team — Design Vision';
  }, []);

  const [lead, ...members] = team;

  return (
    <>
      {/* Page header */}
      <section className="bg-ivory-50 pb-20 pt-40 lg:pb-28 lg:pt-52">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal><span className="eyebrow text-charcoal/60">Meet Our Creative Team</span></Reveal>
            <Reveal delay={0.1}>
              <h1 className="heading-xl mt-8 text-charcoal">The People <br />Behind the Work</h1>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-3 lg:col-start-10">
            <p className="text-[1.08rem] leading-relaxed text-charcoal/60">{teamTagline}</p>
          </Reveal>
        </div>
      </section>

      {/* Lead: large editorial split */}
      <section className="relative overflow-hidden bg-ivory-100 py-24 lg:py-32">
        {/* Brand-mark watermark, bleeding off the right edge behind the quote */}
        <img
          src="/brand/mark.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 top-1/2 h-[70%] -translate-y-1/2 select-none opacity-[0.12] lg:-right-10 lg:h-[88%]"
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
              <h2 className="heading-lg mt-6 text-charcoal">{lead.name}</h2>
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
      </section>

      {/* Rest of the team: portrait, name, role, intro */}
      <section className="bg-ivory-50 py-24 lg:py-36">
        <div className="container-site grid gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08}>
              <article>
                <Portrait member={m} className="aspect-[4/5]" />
                <div className="mt-7 border-t border-charcoal/10 pt-6">
                  <span className="font-display text-[1rem] text-green-deep">{String(i + 2).padStart(2, '0')}</span>
                  <h2 className="mt-2 font-display text-[1.75rem] leading-[1.05] text-charcoal">{m.name}</h2>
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

      {/* Closing */}
      <section className="bg-charcoal-900 py-28 text-ivory lg:py-36">
        <div className="container-site text-center">
          <Reveal>
            <p className="heading-lg mx-auto max-w-4xl">
              Different minds, unique perspectives, <span className="text-green-light">one creative vision.</span>
            </p>
          </Reveal>
          <Reveal delay={0.15} className="mt-12">
            <Link to="/contact" className="btn btn-light">
              <span>Work With Us</span>
              <Arrow className="btn-arrow h-3 w-6" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
