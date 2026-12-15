import { useState } from 'react';
import { contact, socials } from '../content/site.js';
import { Arrow, Reveal } from '../components/ui.jsx';

const initial = { name: '', company: '', email: '', message: '', _gotcha: '' };

/**
 * Contact Us — the last section of the landing page (there is no separate
 * contact page). Editorial heading on the left; email, socials and the
 * enquiry form on the right. The form posts to /api/contact, which emails
 * the enquiry to the studio inbox.
 */
export default function Contact() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [errorText, setErrorText] = useState('');

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();

    // No form endpoint configured: hand off to the visitor's email app.
    if (!contact.formEndpoint) {
      const body = [`Name: ${form.name}`, form.company && `Company: ${form.company}`, `Email: ${form.email}`, '', form.message]
        .filter((l) => l !== false && l !== '')
        .join('\n');
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`New project enquiry — ${form.name}`)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus('sending');
    setErrorText('');
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || '');
      setStatus('sent');
      setForm(initial);
    } catch (err) {
      setErrorText(err.message);
      setStatus('error');
    }
  };

  const activeSocials = socials.filter((s) => s.url);

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden bg-ivory-50 py-20 lg:py-28">
      {/* Brand-mark watermark, right side behind the form */}
      <img
        src="/brand/mark.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-[4%] h-[30%] select-none opacity-[0.1] md:-right-12 md:h-[42%] lg:-right-8 lg:h-[62%]"
      />

      <div className="container-site relative grid gap-16 lg:grid-cols-12 lg:gap-x-12">
        {/* Left: editorial heading */}
        <div className="lg:col-span-6">
          <Reveal>
            <span className="eyebrow eyebrow-lg text-charcoal/75">Contact Us</span>
          </Reveal>
          <Reveal delay={0.1}>
            {/* Stacked editorial lockup: tight, overlapping lines; green "to"
                tucked under the W; smaller "New Project" with a green "?". */}
            <div className="relative mt-10 w-fit text-[clamp(4rem,9vw,8.5rem)]">
              <h2 className="font-display leading-[0.72] text-charcoal" aria-label="Want to start a new project?">
                <span className="block" aria-hidden="true">Want</span>
                <span className="-mt-[0.04em] block whitespace-nowrap" aria-hidden="true">
                  <span className="relative top-[-0.06em] mr-[0.02em] text-[0.66em] text-green">to</span>Start a
                </span>
                <span className="mt-[0.1em] block whitespace-nowrap pl-[0.08em] text-[0.575em] leading-none" aria-hidden="true">
                  New Project<span className="text-green">?</span>
                </span>
              </h2>
              <p className="ml-[42%] mt-[0.5em] whitespace-nowrap font-display text-[0.3em] leading-none text-green">or just say Hello...</p>
            </div>
          </Reveal>
        </div>

        {/* Right: email (top right), socials, form */}
        <div className="lg:col-span-5 lg:col-start-8 lg:pt-16">
          <Reveal>
            <p className="text-[0.85rem] font-medium uppercase tracking-[0.2em] text-stone">Email us</p>
            <a
              href={`mailto:${contact.email}`}
              className="mt-3 inline-block border-b border-charcoal/40 pb-1 font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight text-charcoal transition-colors hover:border-green hover:text-green-deep"
            >
              {contact.email}
            </a>
            {activeSocials.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-6">
                {activeSocials.map((s) => (
                  <li key={s.name}>
                    <a href={s.url} target="_blank" rel="noreferrer" className="link-underline text-[0.85rem] uppercase tracking-[0.2em] text-charcoal">
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>

          <Reveal delay={0.15} className="mt-12">
            {status === 'sent' ? (
              <div className="border-t border-charcoal/15 pt-10" role="status">
                <span className="block h-px w-14 bg-green" />
                <h3 className="heading-md mt-8 text-charcoal">Thank you — your message is on its way.</h3>
                <p className="mt-4 text-charcoal/65">We’ll be in touch shortly.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="relative">
                <div className="grid gap-x-8 sm:grid-cols-2">
                  <label className="block">
                    <span className="sr-only">Name</span>
                    <input name="name" required value={form.name} onChange={update} placeholder="Name *" autoComplete="name" className="field" />
                  </label>
                  <label className="block">
                    <span className="sr-only">Company (optional)</span>
                    <input name="company" value={form.company} onChange={update} placeholder="Company (optional)" autoComplete="organization" className="field" />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="sr-only">Email</span>
                    <input name="email" type="email" required value={form.email} onChange={update} placeholder="Email *" autoComplete="email" className="field" />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="sr-only">Describe your project and goals</span>
                    <textarea name="message" required rows={5} value={form.message} onChange={update} placeholder="Describe your project and goals *" className="field resize-none" />
                  </label>
                  {/* Honeypot: hidden from people, tempting to spam bots. */}
                  <label className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                    Leave this empty
                    <input name="_gotcha" tabIndex={-1} autoComplete="off" value={form._gotcha} onChange={update} />
                  </label>
                </div>
                <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
                  <p className="text-[0.9rem] text-stone">* Required</p>
                  <button type="submit" disabled={status === 'sending'} className="btn btn-dark disabled:opacity-60">
                    <span>{status === 'sending' ? 'Sending…' : 'Send Message'}</span>
                    <Arrow className="btn-arrow h-3 w-6" />
                  </button>
                </div>
                {status === 'error' && (
                  <p className="mt-6 text-[1rem] text-red-700" role="alert">
                    {errorText || 'Something went wrong.'} You can also email us directly at{' '}
                    <a href={`mailto:${contact.email}`} className="underline">{contact.email}</a>.
                  </p>
                )}
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
