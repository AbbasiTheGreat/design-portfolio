import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

/** Fades + lifts children into view once, as they scroll in. */
export function Reveal({ children, delay = 0, y = 32, className = '', as = 'div' }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1.1, ease, delay }}
    >
      {children}
    </Tag>
  );
}

/** Image that unveils with a clip-path wipe, then settles from a slight zoom. */
export function RevealImage({ src, alt, className = '', imgClassName = '', delay = 0 }) {
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1.3, ease, delay }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full object-cover ${imgClassName}`}
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 1.8, ease, delay }}
      />
    </motion.div>
  );
}

export function Arrow({ className = 'h-3 w-6' }) {
  return (
    <svg viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1.2" className={className} aria-hidden="true">
      <path d="M0 6h22M17 1l5 5-5 5" />
    </svg>
  );
}

export function SectionHeading({ eyebrow, title, intro, align = 'left', dark = false }) {
  // Without a title, the label itself is the section's heading.
  const Label = title ? 'span' : 'h2';
  return (
    <div className={`grid gap-8 lg:grid-cols-12 lg:items-end ${align === 'center' ? 'text-center' : ''}`}>
      <div className={align === 'center' ? 'lg:col-span-12' : 'lg:col-span-7'}>
        <Reveal>
          <Label className={`eyebrow eyebrow-lg ${dark ? 'text-ivory/75' : 'text-charcoal/75'}`}>{eyebrow}</Label>
        </Reveal>
        {title && (
          <Reveal delay={0.1}>
            <h2 className={`heading-lg mt-6 ${dark ? 'text-ivory' : 'text-charcoal'}`}>{title}</h2>
          </Reveal>
        )}
      </div>
      {intro && (
        <Reveal delay={0.2} className={align === 'center' ? 'lg:col-span-12' : 'lg:col-span-4 lg:col-start-9'}>
          <p className={`text-[1.08rem] leading-relaxed ${dark ? 'text-ivory/60' : 'text-charcoal/60'}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
