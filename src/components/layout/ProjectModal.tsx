import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, AlertCircle, ArrowUpRight, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { soundEngine } from '@/utils/sound';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSubject?: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export const ProjectModal: React.FC<ProjectModalProps> = ({
  isOpen,
  onClose,
  defaultSubject = 'MERN Stack & Next.js',
}) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    service: defaultSubject,
    message: '',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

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
      setErrorMsg('Please share a brief overview of your project.');
      return;
    }

    setErrorMsg('');
    setStatus('submitting');
    soundEngine.playTick(560, 0.05, 0.03);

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
            phone: form.phone.trim() || 'Not provided',
            service: form.service,
            message: form.message.trim(),
            _subject: `New Project Inquiry (${form.service}) — ${form.name.trim()}`,
          }),
        }
      );

      const data = await response.json().catch(() => null);
      if (!response.ok || (data && data.success === 'false')) {
        throw new Error(data?.message || 'Unable to deliver message right now.');
      }

      setStatus('success');
      setStatusMessage('Thank you! Your inquiry has been sent to Shravan.');
      setForm({
        name: '',
        email: '',
        phone: '',
        service: defaultSubject,
        message: '',
      });
    } catch (err) {
      setStatus('error');
      setStatusMessage(
        err instanceof Error
          ? `${err.message} Use the direct email link below.`
          : 'Network error. Please use the direct email link below.'
      );
    }
  };

  const mailtoHref = `mailto:${PORTFOLIO_DATA.contact.email}?subject=${encodeURIComponent(
    `Project Inquiry (${form.service}) from ${form.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0b0c]/75 p-3 backdrop-blur-sm sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.95, y: 14, filter: 'blur(4px)' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90svh] w-full max-w-md overflow-y-auto rounded-sm border border-[#121212]/20 bg-[#f3f0e7] p-4 text-[#121212] shadow-2xl sm:max-w-xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[#121212]/12 pb-3 sm:pb-4">
              <div>
                <p className="eyebrow">Start a Project</p>
                <h2
                  id="project-modal-title"
                  className="mt-1 font-display text-xl font-extrabold tracking-[-0.03em] text-[#121212] sm:mt-1.5 sm:text-3xl"
                >
                  Let&apos;s build something together.
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close popup form"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#121212]/20 text-[#121212] transition-colors hover:bg-[#121212] hover:text-[#FDF9CF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="modal-name"
                    className="block font-mono text-[10px] tracking-[0.12em] text-[#55524b] uppercase"
                  >
                    Your Name *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="John Doe"
                    className="mt-1.5 w-full border-b border-[#121212]/25 bg-transparent py-2 text-sm text-[#121212] placeholder:text-[#55524b]/60 focus:border-[#121212] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-email"
                    className="block font-mono text-[10px] tracking-[0.12em] text-[#55524b] uppercase"
                  >
                    Email Address *
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full border-b border-[#121212]/25 bg-transparent py-2 text-sm text-[#121212] placeholder:text-[#55524b]/60 focus:border-[#121212] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="modal-phone"
                    className="block font-mono text-[10px] tracking-[0.12em] text-[#55524b] uppercase"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 ..."
                    className="mt-1.5 w-full border-b border-[#121212]/25 bg-transparent py-2 text-sm text-[#121212] placeholder:text-[#55524b]/60 focus:border-[#121212] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-service"
                    className="block font-mono text-[10px] tracking-[0.12em] text-[#55524b] uppercase"
                  >
                    Project Focus
                  </label>
                  <select
                    id="modal-service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="mt-1.5 w-full border-b border-[#121212]/25 bg-[#f3f0e7] py-2 text-sm text-[#121212] focus:border-[#121212] focus:outline-none"
                  >
                    <option value="MERN Stack & Next.js">MERN Stack &amp; Next.js</option>
                    <option value="UI/UX & Framer Design">UI/UX &amp; Framer Design</option>
                    <option value="WordPress & Shopify">WordPress &amp; Shopify</option>
                    <option value="Technical SEO & AI">Technical SEO &amp; AI</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-message"
                  className="block font-mono text-[10px] tracking-[0.12em] text-[#55524b] uppercase"
                >
                  Project Brief *
                </label>
                <textarea
                  id="modal-message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your goals, timeline, and what we're building..."
                  className="mt-1.5 w-full resize-none border-b border-[#121212]/25 bg-transparent py-2 text-sm text-[#121212] placeholder:text-[#55524b]/60 focus:border-[#121212] focus:outline-none"
                />
              </div>

              {errorMsg && <p className="font-mono text-xs text-rose-600">{errorMsg}</p>}

              {status === 'success' && (
                <div className="flex items-center gap-2 rounded-sm border border-emerald-700/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-900">
                  <Check className="h-4 w-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {status === 'error' && (
                <div className="space-y-1 rounded-sm border border-rose-700/30 bg-rose-500/10 px-3 py-2 text-xs text-[#121212]">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                    <span>{statusMessage}</span>
                  </div>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#121212] underline"
                  >
                    <span>Open in Email Client</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-full bg-[#121212] px-7 py-3 font-mono text-xs font-medium tracking-[0.08em] text-[#FDF9CF] uppercase transition-transform hover:scale-[1.03] disabled:opacity-50"
                >
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Inquiry'}</span>
                  <Send className="h-3.5 w-3.5" />
                </button>

                <span className="font-mono text-[10px] text-[#55524b]">
                  {PORTFOLIO_DATA.contact.email}
                </span>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
