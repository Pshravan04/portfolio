import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Copy, MessageSquarePlus, Quote } from 'lucide-react';
import { ReviewFormModal, type ReviewEntry } from '@/components/layout/ReviewFormModal';
import { soundEngine } from '@/utils/sound';

const SHEET_ID = '1hnvxifNGP2urqrm8PpDtfWltgfxz5Ae-vzPakWBOxoI';
const GVIZ_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json`;
const SITE_URL = 'https://shravan-phutane-portfolio.netlify.app';
const FRIEND_FORM_URL = `${SITE_URL}/?review=1`;

const LOCAL_STORAGE_KEY = 'shravan_portfolio_reviews_v1';

function fallbackAvatar(name: string): string {
  const initial = (name.trim()[0] || 'S').toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="60" fill="#121212"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="44" font-weight="700" fill="#FDF9CF">${initial}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

interface GvizCell {
  v?: string | number | null;
  f?: string;
}

interface GvizRow {
  c?: (GvizCell | null)[];
}

interface GvizCol {
  label?: string;
}

function parseGvizJson(rawText: string): ReviewEntry[] {
  const start = rawText.indexOf('{');
  const end = rawText.lastIndexOf('}');
  if (start === -1 || end === -1) return [];

  const parsed = JSON.parse(rawText.slice(start, end + 1)) as {
    table?: { cols?: GvizCol[]; rows?: GvizRow[] };
  };
  const cols = parsed.table?.cols ?? [];
  const rows = parsed.table?.rows ?? [];

  const findColIdx = (keywords: string[]) =>
    cols.findIndex((c) => {
      const label = (c.label || '').toLowerCase();
      return keywords.some((kw) => label.includes(kw));
    });

  const nameIdx = findColIdx(['name', 'author', 'who']);
  const roleIdx = findColIdx(['role', 'relation', 'company', 'title']);
  const msgIdx = findColIdx(['message', 'review', 'note', 'comment', 'feedback', 'write']);
  const avatarIdx = findColIdx(['avatar', 'photo', 'image', 'pic']);
  const dateIdx = findColIdx(['date', 'time', 'timestamp']);

  const entries: ReviewEntry[] = [];
  rows.forEach((row, rIdx) => {
    const cells = row.c ?? [];
    const getVal = (idx: number) => {
      if (idx < 0 || idx >= cells.length || !cells[idx]) return '';
      const cell = cells[idx];
      return String(cell?.f ?? cell?.v ?? '').trim();
    };

    const name = getVal(nameIdx !== -1 ? nameIdx : 0);
    const message = getVal(msgIdx !== -1 ? msgIdx : nameIdx === 0 ? 1 : 2);
    if (!name || !message) return;

    const role = getVal(roleIdx) || 'Friend & Collaborator';
    const rawAvatar = getVal(avatarIdx);
    const createdAt = getVal(dateIdx);

    entries.push({
      id: `sheet-${rIdx}`,
      name,
      role,
      message,
      avatar: rawAvatar.startsWith('http') || rawAvatar.startsWith('data:') ? rawAvatar : fallbackAvatar(name),
      createdAt,
    });
  });

  return entries;
}

export const ReviewsSection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [sheetReviews, setSheetReviews] = useState<ReviewEntry[]>([]);
  const [localReviews, setLocalReviews] = useState<ReviewEntry[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as ReviewEntry[]) : [];
    } catch {
      return [];
    }
  });
  const [loading, setLoading] = useState(true);
  const [sheetAccessible, setSheetAccessible] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);

  // Open automatically when someone visits /?review=1 or #write-review
  const [modalOpen, setModalOpen] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('review') === '1' || window.location.hash === '#write-review';
  });

  useEffect(() => {
    const controller = new AbortController();
    fetch(GVIZ_URL, { signal: controller.signal })
      .then(async (res) => {
        const text = await res.text();
        if (!res.ok || text.includes('accounts.google.com') || text.includes('<!DOCTYPE html>')) {
          setSheetAccessible(false);
          return;
        }
        const parsed = parseGvizJson(text);
        setSheetReviews(parsed);
        setSheetAccessible(true);
      })
      .catch(() => {
        setSheetAccessible(false);
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const allReviews = [...localReviews, ...sheetReviews];

  const handleSubmitted = (entry: ReviewEntry) => {
    setLocalReviews((prev) => {
      const next = [entry, ...prev];
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(FRIEND_FORM_URL);
      setCopiedLink(true);
      soundEngine.playTick(600, 0.04, 0.025);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Fallback
    }
  };

  return (
    <section
      id="reviews"
      className="relative border-t border-[rgba(18,18,18,0.14)] bg-[#f3f0e7] px-[var(--gutter)] py-20 text-[#121212] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[rgba(18,18,18,0.14)] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Friends &amp; Collaborators</p>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,6vw,5.2rem)] leading-[0.9] font-extrabold tracking-[-0.05em] text-[#121212]">
              Kind Words.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-2 rounded-full border border-[#121212]/20 bg-[#e8e3d6]/70 px-4 py-2.5 font-mono text-xs font-medium text-[#121212] transition-colors hover:border-[#121212] hover:bg-[#e8e3d6]"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-700" />
                  <span>Link Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Friend Form Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playTick(540, 0.045, 0.025);
                setModalOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#121212] px-5 py-2.5 font-mono text-xs font-medium text-[#FDF9CF] transition-transform hover:scale-105"
            >
              <MessageSquarePlus className="h-3.5 w-3.5" />
              <span>Write a Review →</span>
            </button>
          </div>
        </div>

        {/* Reviews Grid or Empty/Sheet-Notice State */}
        {loading ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-44 animate-pulse rounded-sm border border-[#121212]/10 bg-[#e8e3d6]/60"
              />
            ))}
          </div>
        ) : allReviews.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {allReviews.map((rev, idx) => (
              <motion.article
                key={rev.id}
                initial={prefersReduced ? false : { opacity: 0, y: 18, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.07, 0.35) }}
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between rounded-sm border border-[#121212]/15 bg-[#e8e3d6]/55 p-6 transition-colors hover:border-[#121212] hover:bg-[#e8e3d6]"
              >
                <div>
                  <Quote className="h-5 w-5 text-[#121212]/35" />
                  <p className="mt-3 text-sm leading-relaxed text-[#121212]">&ldquo;{rev.message}&rdquo;</p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-[#121212]/10 pt-4">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="h-11 w-11 shrink-0 rounded-full border border-[#121212]/20 object-cover"
                  />
                  <div className="min-w-0">
                    <div className="truncate font-display text-base font-bold text-[#121212]">
                      {rev.name}
                    </div>
                    <div className="truncate font-mono text-[11px] text-[#55524b]">{rev.role}</div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-sm border border-dashed border-[#121212]/25 bg-[#e8e3d6]/45 p-8 text-center sm:p-12">
            <p className="font-display text-2xl font-bold text-[#121212]">
              No notes posted yet—be the first!
            </p>
            <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-[#55524b] sm:text-sm">
              {sheetAccessible
                ? 'Connected to your Google Sheet. Share the friend link or post the first note right now.'
                : 'Note: Your Google Sheet is currently set to Restricted. Set Share → "Anyone with the link (Viewer)" so entries from the sheet appear here automatically.'}
            </p>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#121212] px-6 py-3 font-mono text-xs font-medium text-[#FDF9CF] transition-transform hover:scale-105"
            >
              <span>Write the First Note →</span>
            </button>
          </div>
        )}
      </div>

      <ReviewFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmitted={handleSubmitted}
      />
    </section>
  );
};
