import { useEffect, useState } from 'react';
import { contact, socials } from '../content/site.js';
import { Arrow, Reveal } from '../components/ui.jsx';

const initial = { name: '', company: '', email: '', message: '', _gotcha: '' };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    document.title = 'Contact — Design Vision';
  }, []);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();

    // No form service configured yet: hand off to the visitor's email app.
    if (!contact.formEndpoint) {
      const body = [
        `Name: ${form.name}`,
        form.company && `Company: ${form.company}`,
        `Email: ${form.email}`,
        '',
        form.message,
      ].filter((l) => l !== false && l !== '').join('\n');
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
    <section className="bg-ivory-50 pb-28 pt-40 lg:pb-40 lg:pt-52">
      <div className="container-site grid gap-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><span className="eyebrow text-charcoal/60">Contact Us</span></Reveal>
          <Reveal delay={0.1}>
            <h1 className="heading-xl mt-8 text-charcoal">Let’s Make it Happen</h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-10 max-w-md text-[1.08rem] leading-relaxed text-charcoal/65">
              Tell us about your project and goals. We’ll get back to you to talk through ideas, timelines and
              how we can bring your vision to life.
            </p>
          </Reveal>

          <Reveal delay={0.3} className="mt-14 space-y-8 border-t border-charcoal/10 pt-10">
            <div>
              <p className="text-[0.8rem] uppercase tracking-[0.2em] text-stone">Email</p>
              <a href={`mailto:${contact.email}`} className="link-underline mt-2 inline-block font-display text-2xl text-charcoal">
                {contact.email}
              </a>
            </div>
            {contact.phone && (
              <div>
                <p className="text-[0.8rem] uppercase tracking-[0.2em] text-stone">Phone</p>
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="link-underline mt-2 inline-block font-display text-2xl text-charcoal">{contact.phone}</a>
              </div>
            )}
            {contact.location && (
              <div>
                <p className="text-[0.8rem] uppercase tracking-[0.2em] text-stone">Studio</p>
                <p className="mt-2 font-display text-2xl text-charcoal">{contact.location}</p>
              </div>
            )}
            {activeSocials.length > 0 && (
              <ul className="flex flex-wrap gap-6">
                {activeSocials.map((s) => (
                  <li key={s.name}>
                    <a href={s.url} target="_blank" rel="noreferrer" className="link-underline text-[0.85rem] uppercase tracking-[0.2em] text-charcoal">{s.name}</a>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
          {status === 'sent' ? (
            <div className="flex h-full flex-col justify-center border border-charcoal/10 bg-ivory-100 p-12">
              <span className="h-px w-14 bg-green" />
              <h2 className="heading-md mt-8 text-charcoal">Thank you — your message is on its way.</h2>
              <p className="mt-4 text-charcoal/65">We’ll be in touch shortly.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="border border-charcoal/10 bg-ivory-100/60 p-8 sm:p-12">
              <h2 className="font-display text-3xl text-charcoal">Tell us about your project</h2>
              <div className="mt-8 grid gap-x-8 sm:grid-cols-2">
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
                <p className="text-[0.85rem] text-stone">* Required</p>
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
    </section>
  );
}
