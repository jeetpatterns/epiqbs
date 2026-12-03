import { metric } from '@vercel/functions';
import nodemailer from 'nodemailer';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildTextBody({ fullName, phone, email, service, message, source }) {
  return [
    'New Website Enquiry — EPIQ Business Solutions',
    '----------------------------------------------',
    `Source: ${source || 'Website Form'}`,
    `Full Name: ${fullName}`,
    `Phone: ${phone || 'Not provided'}`,
    `Email: ${email || 'Not provided'}`,
    `Interested In: ${service || 'General Enquiry'}`,
    '',
    'Message:',
    message || 'No message provided.',
  ].join('\n');
}

function buildHtmlBody({ fullName, phone, email, service, message, source }) {
  const rows = [
    ['Source', source || 'Website Form'],
    ['Full Name', fullName],
    ['Phone', phone || 'Not provided'],
    ['Email', email || 'Not provided'],
    ['Interested In', service || 'General Enquiry'],
  ];

  const tableRows = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#334155;width:150px;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#0f172a;">${escapeHtml(val)}</td>
        </tr>`,
    )
    .join('');

  return `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #dbeafe;border-radius:12px;overflow:hidden;">
      <div style="background:linear-gradient(90deg,#085fb3,#1188e6);padding:20px 24px;color:#ffffff;">
        <h2 style="margin:0;font-size:20px;">New Website Enquiry</h2>
        <p style="margin:4px 0 0;font-size:13px;opacity:0.9;">EPIQ Business Solutions — Rajkot</p>
      </div>
      <div style="padding:20px 24px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">${tableRows}</table>
        <div style="margin-top:18px;padding:14px;background:#f8fafc;border-radius:8px;border:1px solid #e2e8f0;">
          <p style="margin:0 0 6px;font-size:12px;font-weight:700;color:#475569;text-transform:uppercase;">Message</p>
          <p style="margin:0;font-size:14px;line-height:1.55;color:#0f172a;white-space:pre-line;">${escapeHtml(message || 'No message provided.')}</p>
        </div>
      </div>
    </div>
  `;
}

export async function POST(request) {
  const startedAt = performance.now();
  let sourceTag = 'unknown';

  try {
    const body = await request.json();
    const fullName = String(body?.fullName || '').trim();
    const phone = String(body?.phone || '').trim();
    const email = String(body?.email || '').trim();
    const service = String(body?.service || '').trim();
    const message = String(body?.message || '').trim();
    const source = String(body?.source || 'website').trim();
    sourceTag = source === 'consultation_modal' ? 'consultation_modal' : 'contact_section';

    if (!fullName) {
      return Response.json({ ok: false, error: 'Full name is required.' }, { status: 400 });
    }
    if (!phone && !email) {
      return Response.json(
        { ok: false, error: 'Please provide a phone number or email address.' },
        { status: 400 },
      );
    }
    if (email && !EMAIL_RE.test(email)) {
      return Response.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || 465);
    const secure =
      process.env.SMTP_SECURE !== undefined
        ? process.env.SMTP_SECURE === 'true'
        : port === 465;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const to = process.env.SMTP_TO || 'info@epiqbs.com, nikhil@epiqbs.com';
    const from = process.env.SMTP_FROM || (user ? `EPIQ Website <${user}>` : '');

    if (!host || !user || !pass) {
      metric('enquiry.submitted', 1, { outcome: 'unconfigured', source: sourceTag });
      return Response.json(
        {
          ok: false,
          error:
            'SMTP email is not configured on the server yet. Add SMTP_HOST, SMTP_USER, and SMTP_PASS in Vercel Environment Variables.',
        },
        { status: 503 },
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    const subject = service
      ? `New Enquiry: ${service} — ${fullName}`
      : `New Website Enquiry — ${fullName}`;

    await transporter.sendMail({
      from,
      to,
      ...(email ? { replyTo: email } : {}),
      subject,
      text: buildTextBody({ fullName, phone, email, service, message, source }),
      html: buildHtmlBody({ fullName, phone, email, service, message, source }),
    });

    metric('enquiry.submitted', 1, { outcome: 'success', source: sourceTag });
    metric('enquiry.smtp_duration_ms', Math.round(performance.now() - startedAt), {
      outcome: 'success',
    });

    return Response.json({ ok: true });
  } catch (error) {
    console.error('SMTP send failed:', error);
    metric('enquiry.submitted', 1, { outcome: 'error', source: sourceTag });
    metric('enquiry.smtp_duration_ms', Math.round(performance.now() - startedAt), {
      outcome: 'error',
    });
    return Response.json(
      { ok: false, error: 'Could not send enquiry email right now. Please try again or call us.' },
      { status: 500 },
    );
  }
}
