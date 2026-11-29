'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, Send } from 'lucide-react';
import { ensureGsapRegistered, gsap, SplitText } from '@/lib/gsap';
import { OWNER } from '@/data/portfolio';
import { DashedFrame } from '@/components/ui/DashedFrame';
import { ActionButton } from '@/components/ui/ActionButton';
import { UnderlineLink } from '@/components/ui/UnderlineLink';
import { AccentAsterisk } from '@/components/ui/AccentAsterisk';

interface SubmitState {
  status: 'idle' | 'submitting' | 'sent' | 'fallback' | 'error';
  message?: string;
  mailtoUrl?: string;
}

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Collaboration / BL4NK');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [state, setState] = useState<SubmitState>({ status: 'idle' });
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    ensureGsapRegistered();
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const card = section.querySelector<HTMLElement>('[data-section-card]');
      if (card) {
        gsap.fromTo(
          card,
          { opacity: 0, y: 38, scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.52,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              once: true,
            },
          },
        );
      }

      let split: SplitText | null = null;
      if (headingRef.current) {
        split = SplitText.create(headingRef.current, { type: 'words,chars' });
        gsap.from(split.chars, {
          yPercent: 95,
          opacity: 0,
          duration: 0.55,
          stagger: 0.015,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 84%',
            once: true,
          },
        });
      }

      const panels = gsap.utils.toArray<HTMLElement>('[data-contact-panel]', section);
      if (panels.length) {
        gsap.from(panels, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: panels[0],
            start: 'top 84%',
            once: true,
          },
        });
      }

      return () => {
        split?.revert();
      };
    });

    return () => mm.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState({ status: 'submitting' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          topic,
          message,
          company_website: honeypot,
        }),
      });

      const json = (await res.json()) as {
        ok?: boolean;
        delivery?: 'resend' | 'mailto_fallback';
        mailtoUrl?: string;
        error?: string;
      };

      if (!res.ok || !json.ok) {
        setState({
          status: 'error',
          message: json.error || 'Please check your inputs and try again.',
        });
        return;
      }

      if (json.delivery === 'resend') {
        setState({
          status: 'sent',
          message: `Message dispatched directly to ${OWNER.email}. Expect a response soon.`,
        });
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setState({
          status: 'fallback',
          message: `Validated cleanly. Ready to open email draft to ${OWNER.email}.`,
          mailtoUrl: json.mailtoUrl,
        });
      }
    } catch {
      setState({
        status: 'error',
        message: 'Network error submitting message. You can reach out directly via email.',
      });
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    minHeight: '44px',
    backgroundColor: 'rgba(13, 13, 15, 0.45)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    color: 'var(--c-text)',
    border: '1px solid var(--c-glass-border)',
    padding: '0.75rem 0.9rem',
    fontSize: '0.9375rem',
    outline: 'none',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    marginBottom: '0.4rem',
    fontFamily: 'var(--font-mono), ui-monospace, monospace',
    fontSize: '10px',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: 'var(--c-text-ghost)',
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Contact"
      className="site-gutter"
      style={{
        minHeight: '86dvh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingBlock: 'clamp(4.5rem, 9vh, 6.5rem)',
      }}
    >
      <div data-section-card="" className="site-wrap">
        <DashedFrame sides={['top', 'right', 'bottom', 'left']} className="glass-panel">
        <DashedFrame sides={['bottom']} className="grid-36-64">
          <DashedFrame
            sides={['bottom']}
            mdSides={['right']}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              padding: 'clamp(1.25rem, 2.5vw, 2.5rem)',
            }}
          >
            <p
              className="font-mono"
              style={{
                margin: 0,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '10px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--c-accent)',
              }}
            >
              <Mail size={13} strokeWidth={2} aria-hidden="true" />
              <span>Get in touch</span>
            </p>
            <h2
              ref={headingRef}
              className="font-display"
              style={{
                margin: 0,
                fontSize: 'clamp(2.5rem, 5.5vw, 5.25rem)',
                lineHeight: 0.88,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: 'var(--c-off-text)',
              }}
            >
              Let&apos;s{' '}
              <span style={{ whiteSpace: 'nowrap' }}>
                build<AccentAsterisk size="0.34em" className="ml-[0.06em] align-baseline" />
              </span>
            </h2>
          </DashedFrame>

          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              padding: 'clamp(1.25rem, 2.5vw, 2.5rem)',
            }}
          >
            <p
              style={{
                margin: 0,
                maxWidth: '28rem',
                fontSize: 'clamp(0.9375rem, 1.05vw, 1.0625rem)',
                lineHeight: 1.6,
                color: 'var(--c-text-2)',
              }}
            >
              Direct email, GitHub repositories, LinkedIn, or a quick note below.
            </p>
          </div>
        </DashedFrame>

        <div className="grid-64-36">
          {/* Left: Contact Form */}
          <DashedFrame
            sides={['bottom']}
            mdSides={['right']}
            style={{ padding: 'clamp(1.25rem, 2.5vw, 2.5rem)' }}
          >
            <form
              id="contact-form"
              data-contact-panel=""
              onSubmit={handleSubmit}
              noValidate
              style={{ display: 'grid', gap: '1.25rem' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--c-accent)',
                  }}
                >
                  Send a Direct Note
                </span>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '10px',
                    color: 'var(--c-text-ghost)',
                  }}
                >
                  POST /api/contact
                </span>
              </div>

              <div style={{ position: 'absolute', left: '-9999px', opacity: 0 }} aria-hidden="true">
                <label htmlFor="company-website">Company Website</label>
                <input
                  id="company-website"
                  name="company_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div>
                  <label htmlFor="contact-name" style={labelStyle}>
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" style={labelStyle}>
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" style={labelStyle}>
                  Topic
                </label>
                <input
                  id="contact-topic"
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="contact-message" style={labelStyle}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the project, hackathon, or idea..."
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>

              {state.message && (
                <div
                  role="status"
                  style={{
                    padding: '0.75rem 1rem',
                    border: `1px solid ${state.status === 'error' ? '#ef4444' : 'var(--c-accent)'}`,
                    backgroundColor: state.status === 'error' ? 'var(--c-raised)' : 'var(--c-accent-soft)',
                    fontSize: '0.875rem',
                    color: state.status === 'error' ? '#f87171' : 'var(--c-text)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.4rem',
                  }}
                >
                  <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {state.status === 'error' ? (
                      <AlertCircle size={16} aria-hidden="true" />
                    ) : (
                      <CheckCircle2 size={16} style={{ color: 'var(--c-accent)' }} aria-hidden="true" />
                    )}
                    <span>{state.message}</span>
                  </p>
                  {state.mailtoUrl && (
                    <a
                      href={state.mailtoUrl}
                      className="font-mono"
                      style={{
                        display: 'inline-block',
                        color: 'var(--c-accent)',
                        textDecoration: 'underline',
                        fontSize: '0.75rem',
                      }}
                    >
                      Open email client
                    </a>
                  )}
                </div>
              )}

              <div>
                <button
                  type="submit"
                  disabled={state.status === 'submitting'}
                  className="action-btn action-btn-accent"
                >
                  <span>{state.status === 'submitting' ? 'Sending...' : 'Send Note'}</span>
                  <span className="action-btn-badge" aria-hidden="true">
                    <Send size={13} strokeWidth={2.2} />
                  </span>
                </button>
              </div>
            </form>
          </DashedFrame>

          {/* Right: Direct Channels */}
          <div
            data-contact-panel=""
            style={{
              padding: 'clamp(1.25rem, 2.5vw, 2.5rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '2rem',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <p
                className="font-mono"
                style={{
                  margin: 0,
                  fontSize: '10px',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--c-accent)',
                }}
              >
                Direct Channels
              </p>
              <p style={{ margin: 0, fontSize: '0.9375rem', lineHeight: 1.6, color: 'var(--c-text-2)' }}>
                Open to hackathon teams, open-source UI collaborations, and frontend / browser AI
                engineering builds.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <UnderlineLink
                text={OWNER.email}
                href={`mailto:${OWNER.email}`}
                className="font-mono text-sm"
              />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.5rem' }}>
                <ActionButton text="GitHub" href={OWNER.github} external brand="github" />
                <ActionButton text="LinkedIn" href={OWNER.linkedin} external brand="linkedin" />
              </div>
            </div>
          </div>
        </div>
      </DashedFrame>
      </div>
    </section>
  );
};
