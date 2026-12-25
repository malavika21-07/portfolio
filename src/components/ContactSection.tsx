import { type FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [topic, setTopic] = useState('Internship opportunity');
  const [message, setMessage] = useState('');
  const [mailtoFeedback, setMailtoFeedback] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    if (!mailtoFeedback) return;
    const timer = window.setTimeout(() => setMailtoFeedback(false), 3500);
    return () => window.clearTimeout(timer);
  }, [mailtoFeedback]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

  const handleDraftSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = senderName.trim()
      ? `${topic} — from ${senderName.trim()}`
      : topic;
    const bodyLines = [
      message.trim() || "Hi Malavika, I'd love to connect with you.",
      '',
      senderName.trim() ? `Best,\n${senderName.trim()}` : '',
    ]
      .filter((line, idx, arr) => !(line === '' && idx === arr.length - 1))
      .join('\n');

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines)}`;
    setMailtoFeedback(true);
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-ink text-[#f7f8fa]"
    >
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-20 sm:px-8 sm:pt-28 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs tabular-nums tracking-wide text-slate-400">
              05. Contact
            </p>
            <h2
              id="contact-heading"
              className="font-display mt-5 text-[clamp(2.25rem,4.5vw,3.5rem)] font-medium leading-[1.08] tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Let&apos;s build something{' '}
              <span className="italic font-normal text-blue-300">meaningful</span>.
            </h2>
            <p className="mt-5 max-w-[56ch] text-base leading-relaxed tracking-[0.01em] text-slate-300">
              I&apos;m open to software development internship opportunities, learning
              experiences and collaborations.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group inline-flex min-h-[44px] items-center gap-2 border-b border-white/35 pb-1 text-lg font-medium tracking-[0.01em] text-white transition-colors hover:border-blue-300 hover:text-blue-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300 sm:text-xl"
              >
                <span>{PROFILE.email}</span>
                <ArrowUpRight
                  className="h-5 w-5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-white/20 px-4 py-2 text-xs font-medium tracking-[0.01em] text-slate-200 transition-colors hover:border-white/45 hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[40px] shrink-0 items-center gap-1 whitespace-nowrap text-sm font-medium tracking-[0.01em] text-slate-200 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[40px] shrink-0 items-center gap-1 whitespace-nowrap text-sm font-medium tracking-[0.01em] text-slate-200 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setComposerOpen((open) => !open)}
              aria-expanded={composerOpen}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{composerOpen ? 'Hide message draft' : 'Write a note'}</span>
            </button>
          </div>
        </div>

        {composerOpen && (
          <form
            onSubmit={handleDraftSubmit}
            className="mt-10 rounded-xl border border-white/15 bg-white/[0.04] p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-medium tracking-[0.01em] text-slate-300">
                  Your name
                </span>
                <input
                  type="text"
                  value={senderName}
                  onChange={(event) => setSenderName(event.target.value)}
                  placeholder="Alex Mathew"
                  className="mt-2 w-full rounded-md border border-white/15 bg-ink px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-300 focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium tracking-[0.01em] text-slate-300">
                  Subject
                </span>
                <select
                  value={topic}
                  onChange={(event) => setTopic(event.target.value)}
                  className="mt-2 w-full rounded-md border border-white/15 bg-ink px-3.5 py-2.5 text-sm text-white focus:border-blue-300 focus:outline-none"
                >
                  <option value="Internship opportunity">Internship opportunity</option>
                  <option value="Project collaboration">Project collaboration</option>
                  <option value="General hello">General hello</option>
                </select>
              </label>
            </div>

            <label className="mt-5 block">
              <span className="text-xs font-medium tracking-[0.01em] text-slate-300">
                Message
              </span>
              <textarea
                rows={4}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Share a short note about the role, project, or idea you'd like to discuss."
                className="mt-2 w-full resize-y rounded-md border border-white/15 bg-ink px-3.5 py-2.5 text-sm leading-relaxed text-white placeholder:text-slate-500 focus:border-blue-300 focus:outline-none"
              />
            </label>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-400">
                {mailtoFeedback
                  ? 'Opening your default email app with this draft.'
                  : 'Prepares a draft in your default email application.'}
              </p>

              <button
                type="submit"
                className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-cobalt px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-cobalt-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
              >
                <span>Open email draft</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        )}

        <footer className="mt-20 flex flex-col gap-3 border-t border-white/12 pt-8 text-xs tracking-[0.01em] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {PROFILE.name}</p>
          <p>Designed with curiosity &amp; code.</p>
        </footer>
      </div>
    </section>
  );
}
