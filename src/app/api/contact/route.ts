import { NextResponse } from 'next/server';
import { z } from 'zod';
import { OWNER } from '@/data/portfolio';

export const ContactPayloadSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(120),
  email: z.string().trim().email('Please provide a valid email address'),
  topic: z.string().trim().min(1).max(120).optional().default('General Hello'),
  message: z.string().trim().min(4, 'Message must be at least 4 characters').max(3000),
  company_website: z.string().optional(),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON request payload' }, { status: 400 });
  }

  const parsed = ContactPayloadSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || 'Validation failed';
    return NextResponse.json({ ok: false, error: firstIssue }, { status: 400 });
  }

  const { name, email, topic, message, company_website } = parsed.data;

  // Honeypot spam trap: respond silently OK without forwarding
  if (company_website && company_website.trim().length > 0) {
    return NextResponse.json({ ok: true, delivery: 'resend' }, { status: 200 });
  }

  const safeTopic = topic.replace(/[\r\n]+/g, ' ').trim();
  const safeName = name.replace(/[\r\n]+/g, ' ').trim();

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio Contact <onboarding@resend.dev>',
          to: [OWNER.email],
          reply_to: email,
          subject: `[Portfolio] ${safeTopic} — ${safeName}`,
          text: `From: ${safeName} <${email}>\nTopic: ${safeTopic}\n\n${message}`,
        }),
      });
      if (resendRes.ok) {
        return NextResponse.json({ ok: true, delivery: 'resend' }, { status: 200 });
      }
      console.error('Resend upstream non-OK:', resendRes.status);
    } catch (err) {
      console.error('Resend dispatch error:', err);
    }
  }

  const mailtoUrl = `mailto:${OWNER.email}?subject=${encodeURIComponent(
    `[Portfolio] ${safeTopic} — ${safeName}`,
  )}&body=${encodeURIComponent(`From: ${safeName} (${email})\n\n${message}`)}`;

  return NextResponse.json({
    ok: true,
    delivery: 'mailto_fallback',
    mailtoUrl,
  });
}
