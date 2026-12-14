import { useEffect } from 'react';
import Hero from '../sections/Hero.jsx';
import Stats from '../sections/Stats.jsx';
import Featured from '../sections/Featured.jsx';
import Marquee from '../sections/Marquee.jsx';
import About from '../sections/About.jsx';
import Services from '../sections/Services.jsx';
import Team from '../sections/Team.jsx';
import Testimonials from '../sections/Testimonials.jsx';
import CallToAction from '../sections/CallToAction.jsx';

export default function Home() {
  useEffect(() => {
    document.title = 'Design Vision — Creative Design Studio';
  }, []);

  return (
    <>
      <Hero />
      <Stats />
      <Featured />
      <Marquee />
      <About />
      <Services />
      <Team />
      <Testimonials />
      <CallToAction />
    </>
  );
}
