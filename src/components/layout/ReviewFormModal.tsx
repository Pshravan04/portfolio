import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, Check, Sparkles } from 'lucide-react';
import { soundEngine } from '@/utils/sound';

export interface ReviewEntry {
  id: string;
  name: string;
  role: string;
  message: string;
  avatar: string;
  createdAt: string;
}

interface ReviewFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitted: (entry: ReviewEntry) => void;
}

const PRESET_AVATARS = [
  {
    id: 'male-1',
    label: 'Male · Glasses',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="60" fill="#121212"/><path d="M22 120c4-24 20-34 38-34s34 10 38 34" fill="#2b2924"/><circle cx="60" cy="55" r="21" fill="#f1d2b6"/><path d="M39 50c0-15 10-25 21-25s21 10 21 23c-6-5-14-7-21-7s-15 2-21 9z" fill="#1f1e1c"/><rect x="44" y="50" width="13" height="10" rx="3" fill="none" stroke="#121212" stroke-width="2.4"/><rect x="63" y="50" width="13" height="10" rx="3" fill="none" stroke="#121212" stroke-width="2.4"/><line x1="57" y1="55" x2="63" y2="55" stroke="#121212" stroke-width="2.2"/><circle cx="50.5" cy="55" r="2" fill="#121212"/><circle cx="69.5" cy="55" r="2" fill="#121212"/><path d="M53 66c4 3 10 3 14 0" fill="none" stroke="#121212" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  },
  {
    id: 'female-1',
    label: 'Female · Bob & Glasses',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="60" fill="#FDF9CF"/><path d="M32 76c0-28 11-46 28-46s28 18 28 46v14H32V76z" fill="#1f1e1c"/><path d="M22 120c4-22 20-32 38-32s34 10 38 32" fill="#121212"/><circle cx="60" cy="56" r="20" fill="#f3d4b8"/><path d="M40 50c4-11 14-16 24-15 7 1 13 5 16 14-7-4-15-5-22-4-7 1-13 3-18 5z" fill="#1f1e1c"/><circle cx="51" cy="56" r="6" fill="none" stroke="#121212" stroke-width="2.2"/><circle cx="69" cy="56" r="6" fill="none" stroke="#121212" stroke-width="2.2"/><line x1="57" y1="56" x2="63" y2="56" stroke="#121212" stroke-width="2"/><circle cx="51" cy="56" r="1.8" fill="#121212"/><circle cx="69" cy="56" r="1.8" fill="#121212"/><path d="M54 66c4 3 8 3 12 0" fill="none" stroke="#121212" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  },
  {
    id: 'male-2',
    label: 'Male · Hoodie',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="60" fill="#e8e3d6"/><path d="M20 120c5-24 21-34 40-34s35 10 40 34" fill="#121212"/><circle cx="60" cy="56" r="21" fill="#d9a67c"/><path d="M38 50c2-15 12-24 22-24 12 0 21 9 22 23-5-6-13-8-22-8s-17 3-22 9z" fill="#18181b"/><circle cx="52" cy="56" r="2.3" fill="#121212"/><circle cx="68" cy="56" r="2.3" fill="#121212"/><path d="M52 67c5 4 11 4 16 0" fill="none" stroke="#121212" stroke-width="2.4" stroke-linecap="round"/><path d="M46 86l14 14 14-14" fill="none" stroke="#FDF9CF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  },
  {
    id: 'female-2',
    label: 'Female · Ponytail',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="60" fill="#2b2924"/><circle cx="83" cy="44" r="12" fill="#141416"/><path d="M22 120c4-22 20-32 38-32s34 10 38 32" fill="#FDF9CF"/><circle cx="60" cy="56" r="20" fill="#e4b792"/><path d="M40 53c0-15 9-25 20-25s20 10 20 25c-6-7-13-9-20-9s-14 2-20 9z" fill="#141416"/><circle cx="52" cy="57" r="2.2" fill="#121212"/><circle cx="68" cy="57" r="2.2" fill="#121212"/><path d="M54 67c4 3 8 3 12 0" fill="none" stroke="#121212" stroke-width="2.2" stroke-linecap="round"/><circle cx="39" cy="62" r="2.5" fill="#FDF9CF"/><circle cx="81" cy="62" r="2.5" fill="#FDF9CF"/></svg>`,
  },
  {
    id: 'male-3',
    label: 'Male · Beanie',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="60" fill="#d8c84a"/><path d="M22 120c4-22 20-32 38-32s34 10 38 32" fill="#121212"/><circle cx="60" cy="58" r="20" fill="#f1d2b6"/><path d="M38 48c0-15 10-24 22-24s22 9 22 24H38z" fill="#121212"/><rect x="36" y="42" width="48" height="9" rx="4.5" fill="#2b2924"/><circle cx="52" cy="59" r="2.3" fill="#121212"/><circle cx="68" cy="59" r="2.3" fill="#121212"/><path d="M53 69c4 3 10 3 14 0" fill="none" stroke="#121212" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  },
  {
    id: 'female-3',
    label: 'Female · Wavy',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="60" fill="#121212"/><path d="M34 86c-4-30 8-54 26-54s30 24 26 54H34z" fill="#3a2921"/><path d="M22 120c4-22 20-32 38-32s34 10 38 32" fill="#e8e3d6"/><circle cx="60" cy="57" r="19" fill="#f3d4b8"/><path d="M41 53c3-12 12-18 19-18s16 6 19 18c-6-5-12-7-19-7s-13 2-19 7z" fill="#3a2921"/><circle cx="52" cy="58" r="2.2" fill="#121212"/><circle cx="68" cy="58" r="2.2" fill="#121212"/><path d="M54 67c4 3 8 3 12 0" fill="none" stroke="#121212" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  },
];

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function resizePhotoToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas unavailable'));
          return;
        }
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL('image/webp', 0.82));
      };
      img.onerror = () => reject(new Error('Invalid image file'));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export const ReviewFormModal: React.FC<ReviewFormModalProps> = ({
  isOpen,
  onClose,
  onSubmitted,
}) => {
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [uploadedPhoto, setUploadedPhoto] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await resizePhotoToDataUrl(file);
      setUploadedPhoto(dataUrl);
      setError('');
    } catch {
      setError('Could not load that image. Please try a JPG or PNG.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || done) return;
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!message.trim() || message.trim().length < 6) {
      setError('Please write a short note for Shravan.');
      return;
    }

    setError('');
    setSubmitting(true);
    soundEngine.playTick(560, 0.05, 0.03);

    const preset = PRESET_AVATARS[selectedPreset];
    const avatar = uploadedPhoto || svgToDataUrl(preset.svg);

    const entry: ReviewEntry = {
      id: `local-${Date.now()}`,
      name: name.trim(),
      role: role.trim() || 'Friend & Collaborator',
      message: message.trim(),
      avatar,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    // Google Apps Script Web App endpoint (text/plain avoids CORS preflight on Apps Script)
    const webhookUrl =
      (import.meta.env.VITE_REVIEWS_WEBHOOK_URL as string | undefined) ||
      'https://script.google.com/macros/s/AKfycbyxn0SFfFXdXRXiSKNdvar7cN07tuLn4xTMUKtfdUaCGPTnK3dr34gKwiHx50ll9Vmd/exec';
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(entry),
        });
      } catch {
        // Still keep local preview if offline
      }
    }

    onSubmitted(entry);
    setSubmitting(false);
    setDone(true);
    window.setTimeout(() => {
      setDone(false);
      setName('');
      setRole('');
      setMessage('');
      setUploadedPhoto(null);
      onClose();
    }, 1100);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0b0c]/75 p-3 backdrop-blur-sm sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90svh] w-full max-w-md overflow-y-auto rounded-sm border border-[#121212]/20 bg-[#f3f0e7] p-4 text-[#121212] shadow-2xl sm:max-w-lg sm:p-8"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#121212]/12 pb-3 sm:pb-4">
              <div>
                <p className="eyebrow">Friend &amp; Client Note</p>
                <h2
                  id="review-modal-title"
                  className="mt-1 font-display text-xl font-extrabold tracking-tight sm:mt-1.5 sm:text-3xl"
                >
                  Write something for Shravan.
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close review form"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#121212]/20 hover:bg-[#121212] hover:text-[#FDF9CF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5 sm:mt-5 sm:space-y-5">
              {/* Avatar Picker or Photo Upload */}
              <div>
                <span className="block font-mono text-[10px] tracking-[0.12em] text-[#55524b] uppercase">
                  Choose an Avatar or Upload Photo
                </span>
                <div className="mt-2 flex flex-wrap items-center gap-2 sm:mt-2.5 sm:gap-2.5">
                  {PRESET_AVATARS.map((av, idx) => {
                    const active = !uploadedPhoto && selectedPreset === idx;
                    return (
                      <button
                        key={av.id}
                        type="button"
                        onClick={() => {
                          setUploadedPhoto(null);
                          setSelectedPreset(idx);
                          soundEngine.playTick(480, 0.03, 0.02);
                        }}
                        className={`h-10 w-10 overflow-hidden rounded-full border border-[#121212]/20 transition-transform sm:h-12 sm:w-12 ${
                          active
                            ? 'scale-110 ring-2 ring-[#121212] ring-offset-2 ring-offset-[#f3f0e7]'
                            : 'opacity-85 hover:opacity-100'
                        }`}
                        title={av.label}
                      >
                        <img
                          src={svgToDataUrl(av.svg)}
                          alt={av.label}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}

                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#121212]/25 bg-[#e8e3d6] px-3.5 py-2 font-mono text-[11px] font-medium text-[#121212] transition-colors hover:bg-[#121212] hover:text-[#FDF9CF]">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{uploadedPhoto ? 'Change Photo' : 'Upload Photo'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="sr-only"
                    />
                  </label>

                  {uploadedPhoto && (
                    <img
                      src={uploadedPhoto}
                      alt="Uploaded preview"
                      className="h-11 w-11 rounded-full border-2 border-[#121212] object-cover"
                    />
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="rev-name"
                    className="block font-mono text-[10px] tracking-[0.12em] text-[#55524b] uppercase"
                  >
                    Your Name *
                  </label>
                  <input
                    id="rev-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rohan Sharma"
                    className="mt-1.5 w-full border-b border-[#121212]/25 bg-transparent py-2 text-sm text-[#121212] placeholder:text-[#55524b]/60 focus:border-[#121212] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rev-role"
                    className="block font-mono text-[10px] tracking-[0.12em] text-[#55524b] uppercase"
                  >
                    Role / Relation
                  </label>
                  <input
                    id="rev-role"
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. Teammate / Friend"
                    className="mt-1.5 w-full border-b border-[#121212]/25 bg-transparent py-2 text-sm text-[#121212] placeholder:text-[#55524b]/60 focus:border-[#121212] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="rev-msg"
                  className="block font-mono text-[10px] tracking-[0.12em] text-[#55524b] uppercase"
                >
                  Your Note *
                </label>
                <textarea
                  id="rev-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your experience working with Shravan or a note for his portfolio..."
                  className="mt-1.5 w-full resize-none border-b border-[#121212]/25 bg-transparent py-2 text-sm text-[#121212] placeholder:text-[#55524b]/60 focus:border-[#121212] focus:outline-none"
                />
              </div>

              {error && <p className="font-mono text-xs text-rose-600">{error}</p>}

              {done && (
                <div className="flex items-center gap-2 rounded-sm border border-emerald-700/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-900">
                  <Check className="h-4 w-4" />
                  <span>Added! Thank you for your note.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#121212] py-3 font-mono text-xs font-medium tracking-[0.08em] text-[#FDF9CF] uppercase transition-transform hover:scale-[1.02] disabled:opacity-50"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{submitting ? 'Submitting...' : 'Post Note →'}</span>
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
