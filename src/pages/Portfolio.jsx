import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { categories, categoryName, defaultCategory, isCategory, itemsFor } from '../content/portfolio.js';
import Lightbox from '../components/Lightbox.jsx';
import { CameraIcon } from '../components/MapTour.jsx';
import { Reveal } from '../components/ui.jsx';

const PAGE = 18;
const ease = [0.22, 1, 0.36, 1];
const MAPS = 'illustrated-maps';

export default function Portfolio() {
  const [params, setParams] = useSearchParams();
  const requested = params.get('c');
  const active = isCategory(requested) ? requested : defaultCategory;
  const items = useMemo(() => itemsFor(active), [active]);
  const [visible, setVisible] = useState(PAGE);
  // `tour`: start the map camera tour straight away (opened via "Camera Tour").
  const [lightbox, setLightbox] = useState({ index: null, tour: false });

  useEffect(() => {
    document.title = 'Portfolio — Design Vision';
  }, []);
  useEffect(() => setVisible(PAGE), [active]);

  const select = (slug) => setParams({ c: slug }, { replace: true });
  const close = useCallback(() => setLightbox({ index: null, tour: false }), []);
  const goTo = useCallback((index) => setLightbox({ index, tour: false }), []);

  return (
    <>
      <section className="bg-ivory-50 pb-16 pt-40 lg:pt-52">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal><span className="eyebrow text-charcoal/60">Our Work</span></Reveal>
            <Reveal delay={0.1}><h1 className="heading-xl mt-8 text-charcoal">Selected <br />Projects</h1></Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[1.08rem] leading-relaxed text-charcoal/60">
              A showcase of our creative work across publications, branding, illustration, campaigns and
              development-sector communication.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter bar */}
      <div className="sticky top-[75px] z-30 border-y border-charcoal/10 bg-ivory-50/90 backdrop-blur-xl">
        <div className="container-site">
          <div className="-mx-1 flex gap-1 overflow-x-auto py-3 [scrollbar-width:none]" role="tablist" aria-label="Filter by category">
            {categories.map((t) => {
              const isActive = t.slug === active;
              return (
                <button
                  key={t.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => select(t.slug)}
                  className={`relative shrink-0 rounded-full px-5 py-2.5 text-[0.8rem] uppercase tracking-[0.16em] transition-colors duration-300 ${
                    isActive ? 'text-ivory' : 'text-charcoal/60 hover:text-charcoal'
                  }`}
                >
                  {isActive && (
                    <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-charcoal" transition={{ duration: 0.5, ease }} />
                  )}
                  <span className="relative">{t.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <section className="bg-ivory-50 py-14 lg:py-20">
        <div className="container-site">
          <p className="mb-10 text-[0.85rem] uppercase tracking-[0.2em] text-stone">
            {categoryName(active)} — {items.length} pieces
          </p>

          {items.length === 0 ? (
            <p className="py-20 text-center text-charcoal/60">Projects coming soon.</p>
          ) : (
            <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
              {items.slice(0, visible).map((item, i) => (
                <motion.div
                  key={item.id}
                  className="group relative mb-6 overflow-hidden bg-ivory-200 [break-inside:avoid]"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-5% 0px' }}
                  transition={{ duration: 0.9, ease, delay: (i % 3) * 0.06 }}
                >
                  <button
                    type="button"
                    onClick={() => setLightbox({ index: i, tour: false })}
                    className="relative block w-full text-left"
                    aria-label={`Open ${categoryName(item.category)} project ${i + 1}`}
                  >
                    <img
                      src={item.src}
                      width={item.w}
                      height={item.h}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full transition-transform duration-[1.4s] ease-lux group-hover:scale-[1.04]"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-charcoal-900/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="absolute inset-x-5 bottom-5 flex translate-y-3 items-center justify-between text-ivory opacity-0 transition-all duration-500 ease-lux group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="text-[0.8rem] uppercase tracking-[0.2em]">{categoryName(item.category)}</span>
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-ivory text-charcoal">
                        {item.type === 'video' ? (
                          <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg>
                        ) : (
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                        )}
                      </span>
                    </span>
                    {item.type === 'video' && (
                      <span className="absolute left-4 top-4 rounded-full bg-charcoal-900/70 px-3 py-1.5 text-[0.8rem] uppercase tracking-[0.2em] text-ivory backdrop-blur">
                        Video
                      </span>
                    )}
                  </button>

                  {/* Maps: open straight into the camera tour */}
                  {item.category === MAPS && item.type !== 'video' && (
                    <button
                      type="button"
                      onClick={() => setLightbox({ index: i, tour: true })}
                      className="absolute right-3 top-3 flex items-center gap-2 rounded-full bg-charcoal-900/80 px-4 py-2 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ivory shadow-lg backdrop-blur transition-colors hover:bg-green hover:text-charcoal-900"
                    >
                      <CameraIcon />
                      Camera Tour
                    </button>
                  )}
                </motion.div>
              ))}
            </div>
          )}

          {visible < items.length && (
            <div className="mt-16 flex justify-center">
              <button type="button" onClick={() => setVisible((v) => v + PAGE)} className="btn btn-dark">
                <span>Load More Work</span>
                <span className="text-ivory/60">({items.length - visible})</span>
              </button>
            </div>
          )}
        </div>
      </section>

      <Lightbox items={items} index={lightbox.index} tour={lightbox.tour} onClose={close} onIndex={goTo} />
    </>
  );
}
