// Vercel serverless function: POST /api/contact
// Emails contact-form enquiries to the studio inbox through the Hostinger
// mailbox's SMTP server. Credentials come from Vercel environment variables
// (Project → Settings → Environment Variables) — never from the code:
//
//   SMTP_USER   hello@designvission.com        (required)
//   SMTP_PASS   the mailbox password             (required)
//   SMTP_HOST   default smtp.hostinger.com       (optional)
//   SMTP_PORT   default 465 (SSL)                (optional)
//   CONTACT_TO  default = SMTP_USER              (optional, where enquiries go)

import nodemailer from 'nodemailer';

const LIMITS = { name: 120, company: 160, email: 200, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Strip CR/LF so values can't inject extra email headers.
const oneLine = (s) => String(s).replace(/[\r\n]+/g, ' ').trim();

function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  try {
    return JSON.parse(req.body || '{}');
  } catch {
    return {};
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = readBody(req);

  // Honeypot: real visitors never see or fill this field; bots usually do.
  if (body._gotcha) return res.status(200).json({ ok: true });

  const name = oneLine(body.name ?? '');
  const company = oneLine(body.company ?? '');
  const email = oneLine(body.email ?? '');
  const message = String(body.message ?? '').trim();

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Please fill in your name, email and message.' });
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (name.length > LIMITS.name || company.length > LIMITS.company || email.length > LIMITS.email || message.length > LIMITS.message) {
    return res.status(400).json({ error: 'Your message is too long.' });
  }

  const { SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    console.error('Contact form: SMTP_USER / SMTP_PASS environment variables are not set.');
    return res.status(500).json({ error: 'Email is not configured yet.' });
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.hostinger.com',
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    // Greet the mail server as our own domain. Without this, nodemailer uses
    // the serverless machine's internal hostname, which spam filters penalise.
    name: SMTP_USER.split('@')[1] || 'designvission.com',
  });

  const rows = [
    ['Name', name],
    ['Company', company || '—'],
    ['Email', email],
  ];

  try {
    await transporter.sendMail({
      from: `"Design Vision Website" <${SMTP_USER}>`,
      to: process.env.CONTACT_TO || SMTP_USER,
      replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
      subject: `New enquiry from ${name}${company ? ` (${company})` : ''}`,
      text: `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${message}\n\n— Sent from the contact form on designvission.com`,
      html: `
        <div style="font-family:Arial,sans-serif;color:#272622;max-width:600px">
          <h2 style="margin:0 0 16px;color:#272622">New website enquiry</h2>
          <table style="border-collapse:collapse;margin-bottom:16px">
            ${rows.map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#8C867A">${k}</td><td style="padding:4px 0"><strong>${escapeHtml(v)}</strong></td></tr>`).join('')}
          </table>
          <div style="padding:16px;background:#F4EFE7;border-left:3px solid #89AA48;white-space:pre-wrap">${escapeHtml(message)}</div>
          <p style="color:#8C867A;font-size:12px;margin-top:16px">Sent from the contact form on designvission.com — reply to this email to answer ${escapeHtml(name)} directly.</p>
        </div>`,
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Contact form: sending failed —', err.message);
    return res.status(502).json({ error: 'Your message could not be sent. Please email us directly.' });
  }
}
