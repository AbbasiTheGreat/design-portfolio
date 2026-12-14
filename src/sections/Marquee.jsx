import { services } from '../content/site.js';

export default function Marquee() {
  const words = services.map((s) => s.title);
  const row = [...words, ...words];
  return (
    <div className="overflow-hidden border-y border-ivory/10 bg-charcoal-900 py-8 text-ivory" aria-hidden="true">
      <div className="animate-marquee flex w-max items-center whitespace-nowrap">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center">
            <span className="px-10 font-display text-[clamp(1.6rem,3vw,2.6rem)] text-ivory/85">{w}</span>
            <span className="h-2.5 w-2.5 rounded-full bg-green" />
          </span>
        ))}
      </div>
    </div>
  );
}
