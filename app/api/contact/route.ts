import { NextResponse } from 'next/server';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { sendMail } from '@/lib/graphMail';

export const runtime = 'nodejs';

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
};

function asString(v: unknown, max: number): string {
  if (typeof v !== 'string') return '';
  return v.trim().slice(0, max);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

let cachedLogo: { contentType: string; contentBytes: string } | null = null;
async function loadLogo() {
  if (cachedLogo) return cachedLogo;
  try {
    // Logo sits on the dark navy header band, so use the dark variant (white text/marks).
    const logoPath = path.join(process.cwd(), 'public', 'waveful_logo_dark.png');
    const buf = await fs.readFile(logoPath);
    cachedLogo = { contentType: 'image/png', contentBytes: buf.toString('base64') };
    return cachedLogo;
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  let payload: ContactPayload;
  try {
    payload = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const name = asString(payload.name, 120);
  const email = asString(payload.email, 200);
  const message = asString(payload.message, 5000);

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Name, email and message are required.' }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
  }

  const recipient = process.env.EMAIL_TO || process.env.EMAIL_FROM;
  if (!recipient) {
    return NextResponse.json({ error: 'Server email is not configured.' }, { status: 500 });
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

  const logo = await loadLogo();
  const logoTag = logo
    ? `<img src="cid:waveful-logo" alt="Waveful Digital Platforms" width="180" height="120" style="display:block;border:0;" />`
    : `<span style="font-size:18px;font-weight:600;color:#f7f4ee;">Waveful Digital Platforms</span>`;

  const html = `<!doctype html>
<html><body style="font-family: -apple-system, Segoe UI, Roboto, sans-serif; color:#0f1a26; background:#f7f4ee; margin:0; padding:24px;">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e6e1d8;">
    <tr>
      <td style="padding:20px 28px;background:#02111f;color:#f7f4ee;text-align:center;">
        ${logoTag}
      </td>
    </tr>
    <tr>
      <td style="padding:28px;">
        <h2 style="margin:0 0 8px;font-size:20px;color:#02111f;">New enquiry from the website</h2>
        <p style="margin:0 0 20px;color:#44566c;font-size:14px;">Submitted via wavefuldigital.com.au</p>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="font-size:14px;">
          <tr><td style="padding:6px 0;color:#44566c;width:90px;">Name</td><td style="padding:6px 0;"><strong>${safeName}</strong></td></tr>
          <tr><td style="padding:6px 0;color:#44566c;">Email</td><td style="padding:6px 0;"><a href="mailto:${safeEmail}" style="color:#1d70b8;">${safeEmail}</a></td></tr>
        </table>
        <hr style="border:none;border-top:1px solid #eee;margin:20px 0;" />
        <div style="font-size:15px;line-height:1.55;color:#0f1a26;">${safeMessage}</div>
      </td>
    </tr>
    <tr>
      <td style="padding:18px 28px;background:#f7f4ee;color:#7a8a99;font-size:12px;text-align:center;">
        Reply directly to this email to respond to ${safeName}.
      </td>
    </tr>
  </table>
</body></html>`;

  try {
    await sendMail({
      to: recipient,
      subject: `New enquiry from ${name} — Waveful site`,
      html,
      replyTo: { address: email, name },
      inlineImages: logo
        ? [{ contentId: 'waveful-logo', contentType: logo.contentType, contentBytes: logo.contentBytes, name: 'logo.png' }]
        : undefined,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Contact send failed:', err);
    return NextResponse.json({ error: 'Failed to send your message. Please try again later.' }, { status: 502 });
  }
}
