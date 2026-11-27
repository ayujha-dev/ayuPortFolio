'use client';

import React, { useState } from 'react';
import { OWNER } from '@/data/portfolio';
import { OutlineButton } from '@/components/ui/OutlineButton';

interface SubmitState {
  status: 'idle' | 'submitting' | 'sent' | 'fallback' | 'error';
  message?: string;
  mailtoUrl?: string;
}

export const ContactForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Collaboration / BL4NK');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [state, setState] = useState<SubmitState>({ status: 'idle' });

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
        message: 'Network error submitting message. You can reach out directly via email below.',
      });
    }
  };

  return (
    <form id="contact-form" className="contact-form-card" onSubmit={handleSubmit} noValidate>
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: 12,
          marginBottom: 18,
          paddingBottom: 12,
          borderBottom: '1.5px dashed var(--color-border-strong)',
        }}
      >
        <h3
          style={{
            margin: 0,
            fontFamily: 'var(--heading-font)',
            fontWeight: 700,
            fontSize: 34,
            lineHeight: 0.95,
            textTransform: 'uppercase',
          }}
        >
          Send a Direct Note
        </h3>
        <span style={{ fontFamily: 'var(--mono-font)', fontSize: 12, color: 'var(--color-ink-muted)' }}>
          POST /api/contact
        </span>
      </div>

      {/* Honeypot trap */}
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

      <div style={{ display: 'grid', gap: 14 }}>
        <div>
          <label
            htmlFor="contact-name"
            style={{
              display: 'block',
              fontFamily: 'var(--mono-font)',
              fontSize: 12,
              fontWeight: 700,
              textTransform: 'uppercase',
              marginBottom: 6,
            }}
          >
            Your Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            className="contact-input"
            placeholder="Alex Rivera"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            style={{
              display: 'block',
              fontFamily: 'var(--mono-font)',
              fontSize: 12,
              fontWeight: 700,
              textTransform: 'uppercase',
              marginBottom: 6,
            }}
          >
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            className="contact-input"
            placeholder="you@domain.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor="contact-topic"
            style={{
              display: 'block',
              fontFamily: 'var(--mono-font)',
              fontSize: 12,
              fontWeight: 700,
              textTransform: 'uppercase',
              marginBottom: 6,
            }}
          >
            Topic
          </label>
          <select
            id="contact-topic"
            name="topic"
            className="contact-input"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          >
            <option value="Collaboration / BL4NK">Collaboration / BL4NK</option>
            <option value="Frontend / Motion Build">Frontend / Motion Build</option>
            <option value="Browser AI Experiment">Browser AI Experiment</option>
            <option value="General Hello">General Hello</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            style={{
              display: 'block',
              fontFamily: 'var(--mono-font)',
              fontSize: 12,
              fontWeight: 700,
              textTransform: 'uppercase',
              marginBottom: 6,
            }}
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            className="contact-textarea"
            placeholder="What are we building?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14, paddingTop: 4 }}>
          <OutlineButton type="submit" disabled={state.status === 'submitting'}>
            <span>{state.status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </OutlineButton>

          {state.message && (
            <p
              role="status"
              style={{
                margin: 0,
                fontFamily: 'var(--mono-font)',
                fontSize: 13,
                fontWeight: 700,
                color: state.status === 'error' ? 'var(--color-error)' : 'var(--color-accent-link)',
              }}
            >
              {state.message}
            </p>
          )}

          {state.mailtoUrl && (
            <OutlineButton href={state.mailtoUrl}>
              <span>Open Email Draft</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </OutlineButton>
          )}
        </div>
      </div>
    </form>
  );
};
