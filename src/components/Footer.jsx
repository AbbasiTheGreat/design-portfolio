import { Link } from 'react-router-dom';
import { brand, contact, nav, socials } from '../content/site.js';

export default function Footer() {
  const activeSocials = socials.filter((s) => s.url);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-900 text-ivory">
      <div className="container-site grid gap-14 border-b border-ivory/10 py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <img src="/brand/wordmark-light.png" alt="Design Vision" className="h-16 w-auto" />
          <p className="mt-8 max-w-sm font-display text-2xl leading-[1.15] text-ivory/85">{brand.closingLine}</p>
        </div>

        <div className="lg:col-span-3 lg:col-start-7">
          <h3 className="eyebrow text-ivory/50">Explore</h3>
          <ul className="mt-6 space-y-3">
            {nav.map((item) => (
              <li key={item.label}>
                <Link to={item.to} className="link-underline text-[1rem] text-ivory/75 hover:text-ivory">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="eyebrow text-ivory/50">Get in touch</h3>
          <ul className="mt-6 space-y-3 text-[1rem] text-ivory/75">
            <li>
              <a href={`mailto:${contact.email}`} className="link-underline hover:text-ivory">{contact.email}</a>
            </li>
            {contact.phone && (
              <li>
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="link-underline hover:text-ivory">{contact.phone}</a>
              </li>
            )}
            {contact.location && <li>{contact.location}</li>}
          </ul>
          {activeSocials.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-5">
              {activeSocials.map((s) => (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noreferrer" className="link-underline text-[0.85rem] uppercase tracking-[0.18em] text-ivory/75 hover:text-ivory">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <Link to="/contact" className="btn btn-outline-light mt-10">
            <span>Start a Project</span>
          </Link>
        </div>
      </div>
      <div className="container-site flex flex-col justify-between gap-3 py-7 text-[0.85rem] text-ivory/40 sm:flex-row">
        <span>© {year} {brand.name}. All rights reserved.</span>
        <span>{brand.tagline}</span>
      </div>
    </footer>
  );
}
