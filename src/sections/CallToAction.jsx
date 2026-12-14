import { Link } from 'react-router-dom';
import { Arrow, Reveal } from '../components/ui.jsx';

export default function CallToAction() {
  return (
    <section className="relative overflow-hidden bg-charcoal-900 py-32 text-ivory lg:py-44">
      <img src="/images/dummy/hero-2.svg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
      <div className="absolute inset-0 bg-charcoal-900/50" />
      <div className="container-site relative text-center">
        <Reveal>
          <span className="eyebrow text-ivory/70">Have a project in mind?</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="heading-xl mx-auto mt-8 max-w-5xl">
            Let’s Create Something <span className="text-green-light">Meaningful</span> Together
          </h2>
        </Reveal>
        <Reveal delay={0.25} className="mt-14">
          <Link to="/contact" className="btn btn-light">
            <span>Start a Conversation</span>
            <Arrow className="btn-arrow h-3 w-6" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
