'use client';

import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { CURATED_PROJECTS, LAB_EXPERIMENTS, OWNER, STACK_AND_CRAFT } from '@/data/portfolio';
import { useTheme } from '@/context/ThemeContext';
import { useTransitionNav } from '@/context/TransitionContext';

interface TerminalOverlayProps {
  open: boolean;
  onClose: () => void;
}

interface TermLine {
  id: number;
  prompt?: string;
  text: string;
  tone?: 'default' | 'accent' | 'muted' | 'error';
  href?: string;
  route?: string;
}

export const TerminalOverlay: React.FC<TerminalOverlayProps> = ({ open, onClose }) => {
  const { theme, toggleTheme } = useTheme();
  const { navigateTo } = useTransitionNav();
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TermLine[]>([
    { id: 1, text: `AYUSH KUMAR JHA (@${OWNER.handle}) — INTERACTIVE SHELL`, tone: 'accent' },
    { id: 2, text: `Type "help" to list commands, or "exit" to return.`, tone: 'muted' },
  ]);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const nextId = useRef(3);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = 'hidden';
    window.setTimeout(() => inputRef.current?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  if (!open) return null;

  const pushLines = (entries: Omit<TermLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => ({ ...entry, id: nextId.current++ })),
    ]);
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    pushLines([{ prompt: 'guest@ayujha:~$', text: cmd }]);
    const [head, ...args] = cmd.split(/\s+/);
    const arg = args.join(' ');

    switch (head.toLowerCase()) {
      case 'help':
        pushLines([
          { text: 'AVAILABLE COMMANDS:', tone: 'accent' },
          { text: '  whoami          Owner profile, education & BL4NK studio' },
          { text: '  ls [works|lab]  List curated builds or lab experiments' },
          { text: '  stack           Show languages, AI & workflow stack' },
          { text: '  open <route>    Navigate to /, /works, /lab, or /work/<slug>' },
          { text: '  theme           Toggle dark / light mode' },
          { text: '  clear           Clear terminal output' },
          { text: '  exit            Close terminal overlay' },
        ]);
        break;
      case 'whoami':
        pushLines([
          { text: `${OWNER.name} (@${OWNER.handle})`, tone: 'accent' },
          { text: OWNER.statusLine },
          { text: `Origin: ${OWNER.origin}` },
          { text: `Studio: ${OWNER.studio}` },
          { text: `Email: ${OWNER.email}`, href: `mailto:${OWNER.email}`, tone: 'accent' },
          { text: `GitHub: ${OWNER.github}`, href: OWNER.github, tone: 'accent' },
        ]);
        break;
      case 'ls':
        if (arg === 'lab') {
          pushLines(
            LAB_EXPERIMENTS.map((exp) => ({
              text: `${exp.code}  ${exp.title} [${exp.category}]`,
              route: '/lab',
            })),
          );
        } else {
          pushLines(
            CURATED_PROJECTS.map((p) => ({
              text: `${p.code}  ${p.title} — ${p.clientOrScope}`,
              route: `/work/${p.slug}`,
            })),
          );
        }
        break;
      case 'stack':
        pushLines(
          STACK_AND_CRAFT.map((s) => ({
            text: `${s.title.padEnd(18)} ${s.items.join(' · ')}`,
          })),
        );
        break;
      case 'open': {
        const target = arg || '/';
        const normalized = target.startsWith('/') ? target : `/${target}`;
        onClose();
        navigateTo(normalized);
        break;
      }
      case 'theme':
        toggleTheme();
        pushLines([{ text: `Theme switched from ${theme}.`, tone: 'accent' }]);
        break;
      case 'clear':
        setLines([]);
        break;
      case 'exit':
      case 'quit':
        onClose();
        break;
      default:
        pushLines([{ text: `Command not found: ${head}. Type "help".`, tone: 'error' }]);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Terminal"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        backgroundColor: 'rgba(13, 13, 15, 0.94)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        color: '#F5F5F7',
        fontFamily: 'var(--font-mono), ui-monospace, monospace',
        display: 'flex',
        flexDirection: 'column',
        padding: 'clamp(1rem, 4vw, 2.5rem)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: '1rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
        }}
      >
        <span style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#FF5A1F' }}>
          guest@ayujha: ~
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close terminal"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            minHeight: '44px',
            paddingInline: '0.5rem',
            fontSize: '0.75rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#A1A1AA',
          }}
        >
          <span>Close</span>
          <X size={16} strokeWidth={2.2} aria-hidden="true" />
        </button>
      </div>

      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          paddingBlock: '1.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.45rem',
          fontSize: '0.875rem',
          lineHeight: 1.55,
        }}
        onClick={() => inputRef.current?.focus()}
      >
        {lines.map((line) => (
          <div key={line.id} style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
            {line.prompt && (
              <span style={{ color: '#FF5A1F', marginRight: '0.6rem' }}>{line.prompt}</span>
            )}
            {line.href ? (
              <a
                href={line.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#FF5A1F', textDecoration: 'underline', textUnderlineOffset: '4px' }}
              >
                {line.text}
              </a>
            ) : line.route ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigateTo(line.route!);
                }}
                style={{ color: '#F5F5F7', textDecoration: 'underline', textUnderlineOffset: '4px', textAlign: 'left' }}
              >
                {line.text}
              </button>
            ) : (
              <span
                style={{
                  color:
                    line.tone === 'accent'
                      ? '#FF5A1F'
                      : line.tone === 'muted'
                        ? '#71717A'
                        : line.tone === 'error'
                          ? '#ef4444'
                          : '#F5F5F7',
                }}
              >
                {line.text}
              </span>
            )}
          </div>
        ))}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
            setInput('');
          }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginTop: '0.25rem' }}
        >
          <span style={{ color: '#FF5A1F', flexShrink: 0 }}>guest@ayujha:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type a command..."
            aria-label="Terminal command input"
            style={{
              flex: 1,
              background: 'transparent',
              border: 0,
              outline: 'none',
              color: '#F5F5F7',
              fontFamily: 'inherit',
              fontSize: 'inherit',
            }}
          />
        </form>
        <div ref={bottomRef} />
      </div>
    </div>
  );
};
