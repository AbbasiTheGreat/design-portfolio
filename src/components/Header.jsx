import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { nav, contact } from '../content/site.js';
import { Arrow } from './ui.jsx';

const ease = [0.22, 1, 0.36, 1];

export default function Header() {
  const { pathname, hash } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname, hash]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  // Light text while floating over the dark hero; dark text on a solid bar elsewhere.
  const overDark = pathname === '/' && !scrolled;
  const isActive = (to) => (to === '/' ? pathname === '/' && !hash : to === pathname || to === `/${hash}`);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-lux ${
          overDark ? 'py-7 text-ivory' : 'bg-ivory-50/85 py-4 text-charcoal shadow-[0_1px_0_rgba(39,38,34,0.08)] backdrop-blur-xl'
        }`}
      >
        <div className="container-site flex items-center justify-between gap-6">
          <Link to="/" aria-label="Design Vision — home" className="shrink-0">
            <img
              src={overDark ? '/brand/wordmark-light.png' : '/brand/wordmark-dark.png'}
              alt="Design Vision"
              className={`w-auto transition-all duration-700 ease-lux ${overDark ? 'h-11' : 'h-9'}`}
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 xl:flex">
            {nav.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                aria-current={isActive(item.to) ? 'page' : undefined}
                className="link-underline text-[0.8rem] font-normal uppercase tracking-[0.18em] opacity-90 hover:opacity-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link to="/contact" className={`btn hidden !py-3 sm:inline-flex ${overDark ? 'btn-light' : 'btn-dark'}`}>
              <span>Contact</span>
              <Arrow className="btn-arrow h-2.5 w-5" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 flex-col items-center justify-center gap-[7px] xl:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <span className="block h-px w-7 bg-current" />
              <span className="block h-px w-7 bg-current" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-charcoal-900 text-ivory"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="container-site flex items-center justify-between py-7">
              <img src="/brand/wordmark-light.png" alt="Design Vision" className="h-11 w-auto" />
              <button type="button" onClick={() => setOpen(false)} className="relative h-11 w-11" aria-label="Close menu">
                <span className="absolute left-2 top-1/2 block h-px w-7 rotate-45 bg-current" />
                <span className="absolute left-2 top-1/2 block h-px w-7 -rotate-45 bg-current" />
              </button>
            </div>
            <nav aria-label="Mobile" className="container-site flex flex-1 flex-col justify-center gap-2">
              {[...nav, { label: 'Contact', to: '/contact' }].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease, delay: 0.25 + i * 0.06 }}
                >
                  <Link to={item.to} className="group flex items-baseline gap-5 py-1">
                    <span className="w-6 text-[0.85rem] text-green">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-display text-[clamp(2.2rem,9vw,3.5rem)] leading-[1.05] transition-colors group-hover:text-green">
                      {item.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="container-site border-t border-ivory/10 py-7 text-[1rem] text-ivory/60">
              <a href={`mailto:${contact.email}`} className="hover:text-ivory">{contact.email}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
