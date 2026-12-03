import React, { useState } from 'react';
import { ArrowRight, Check, AlertCircle, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { soundEngine } from '@/utils/sound';

interface FormState {
  name: string;
  email: string;
  message: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

interface ContactSectionProps {
  onOpenModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenModal }) => {
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errorMsg, setErrorMsg] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || form.name.trim().length < 2) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      setErrorMsg('Please share a brief project note.');
      return;
    }

    setErrorMsg('');
    setStatus('submitting');
    soundEngine.playTick(540, 0.05, 0.03);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${PORTFOLIO_DATA.contact.email}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
            _subject: `Portfolio Inquiry from ${form.name.trim()}`,
          }),
        }
      );

      const data = await response.json().catch(() => null);
      if (!response.ok || (data && data.success === 'false')) {
        throw new Error(data?.message || 'Unable to deliver message right now.');
      }

      setStatus('success');
      setStatusMessage('Thank you! Your message has been sent to Shravan.');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('error');
      setStatusMessage(
        err instanceof Error
          ? `${err.message} Use the direct email link below.`
          : 'Network error. Please use the direct email link below.'
      );
    }
  };

  const mailtoFallbackHref = `mailto:${PORTFOLIO_DATA.contact.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${form.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  return (
    <section
      id="contact"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-[#f3f0e7] py-24 text-[#121212]"
    >
      {/* Giant Outro Marquee (matching sbwebdesign.ch .outro__marquee) */}
      <div className="w-full overflow-hidden whitespace-nowrap select-none">
        <div className="animate-outro-marquee items-center">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="inline-flex items-center">
              <span className="px-[0.25em] font-display text-[clamp(4.5rem,15vw,16rem)] leading-none font-extrabold tracking-[-0.06em] text-[#121212]">
                Let&apos;s talk
              </span>
              <i className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#121212] font-mono text-sm not-italic text-[#FDF9CF] sm:h-12 sm:w-12 sm:text-xl">
                //
              </i>
            </div>
          ))}
        </div>
      </div>

      {/* Centered CTA & Expandable Contact Form */}
      <div className="mx-auto mt-10 w-full max-w-[680px] px-[var(--gutter)] text-center">
        {!formOpen ? (
          <div className="flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={() => {
                soundEngine.playTick(540, 0.05, 0.03);
                onOpenModal();
              }}
              className="inline-flex items-center gap-3 rounded-full bg-[#121212] px-8 py-4 font-mono text-xs font-medium tracking-[0.08em] text-[#f3f0e7] uppercase transition-all hover:scale-105 hover:bg-[#121212] hover:text-[#FDF9CF]"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="font-mono text-xs text-[#55524b]">
              {PORTFOLIO_DATA.contact.email} · {PORTFOLIO_DATA.contact.phoneDisplay}
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-sm border border-[#121212]/15 bg-[#e8e3d6]/65 p-6 text-left sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[#121212]/15 pb-3">
              <span className="font-mono text-xs font-semibold uppercase text-[#121212]">
                Project Inquiry
              </span>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="font-mono text-[11px] text-[#55524b] hover:text-[#121212]"
              >
                Close ✕
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="w-full border-b border-[#121212]/25 bg-transparent py-2.5 text-sm text-[#121212] placeholder:text-[#55524b] focus:border-[#3a1fff] focus:outline-none"
              />
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Your email"
                className="w-full border-b border-[#121212]/25 bg-transparent py-2.5 text-sm text-[#121212] placeholder:text-[#55524b] focus:border-[#3a1fff] focus:outline-none"
              />
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project..."
                className="w-full border-b border-[#121212]/25 bg-transparent py-2.5 text-sm text-[#121212] placeholder:text-[#55524b] focus:border-[#3a1fff] focus:outline-none"
              />
            </div>

            {errorMsg && <p className="mt-3 font-mono text-xs text-[#ff5b2e]">{errorMsg}</p>}

            {status === 'success' && (
              <div className="mt-4 flex items-center gap-2 rounded-sm border border-emerald-700/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-900">
                <Check className="h-4 w-4" />
                <span>{statusMessage}</span>
              </div>
            )}

            {status === 'error' && (
              <div className="mt-4 space-y-1 rounded-sm border border-[#ff5b2e]/40 bg-[#ff5b2e]/10 px-3 py-2 text-xs text-[#121212]">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-[#ff5b2e]" />
                  <span>{statusMessage}</span>
                </div>
                <a
                  href={mailtoFallbackHref}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-[#3a1fff] underline"
                >
                  <span>Open in Email Client</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="mt-6 w-full rounded-full bg-[#121212] py-3 font-mono text-xs font-medium tracking-[0.08em] text-[#f3f0e7] uppercase transition-colors hover:bg-[#3a1fff] disabled:opacity-50"
            >
              {status === 'submitting' ? 'Sending...' : 'Send Message →'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
