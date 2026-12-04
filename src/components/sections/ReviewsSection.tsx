import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  MessageSquarePlus,
  Quote,
  Search,
  X,
} from 'lucide-react';
import { ReviewFormModal, type ReviewEntry } from '@/components/layout/ReviewFormModal';
import { soundEngine } from '@/utils/sound';

const SHEET_ID = '1hnvxifNGP2urqrm8PpDtfWltgfxz5Ae-vzPakWBOxoI';
const getGvizUrl = () =>
  `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&headers=1&t=${Date.now()}`;
const SITE_URL = 'https://shravan-phutane-portfolio.netlify.app';
const FRIEND_FORM_URL = `${SITE_URL}/?review=1`;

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
      if (!label || label.includes('|')) return false;
      return keywords.some((kw) => label.includes(kw));
    });

  let nameIdx = findColIdx(['name', 'author', 'who']);
  let roleIdx = findColIdx(['role', 'relation', 'company', 'title']);
  let msgIdx = findColIdx(['message', 'review', 'note', 'comment', 'feedback', 'write']);
  let avatarIdx = findColIdx(['avatar', 'photo', 'image', 'pic']);
  let dateIdx = findColIdx(['date', 'time', 'timestamp']);

  // Fallback to positional columns (0: Name, 1: Role, 2: Message, 3: Avatar, 4: Date)
  if (nameIdx === -1 || msgIdx === -1 || nameIdx === msgIdx) {
    nameIdx = 0;
    roleIdx = 1;
    msgIdx = 2;
    avatarIdx = 3;
    dateIdx = 4;
  }

  const entries: ReviewEntry[] = [];
  rows.forEach((row, rIdx) => {
    const cells = row.c ?? [];
    const getVal = (idx: number) => {
      if (idx < 0 || idx >= cells.length || !cells[idx]) return '';
      const cell = cells[idx];
      return String(cell?.f ?? cell?.v ?? '').trim();
    };

    const name = getVal(nameIdx);
    const message = getVal(msgIdx);

    // Skip empty rows or literal header row
    if (
      !name ||
      !message ||
      name.toLowerCase() === 'name' ||
      message.toLowerCase() === 'message'
    ) {
      return;
    }

    const role = getVal(roleIdx) || 'Friend & Collaborator';
    const rawAvatar = getVal(avatarIdx);
    const createdAt = getVal(dateIdx);

    entries.push({
      id: `sheet-${rIdx}`,
      name,
      role: role.toLowerCase() === 'role' ? 'Friend & Collaborator' : role,
      message,
      avatar:
        rawAvatar.startsWith('http') || rawAvatar.startsWith('data:')
          ? rawAvatar
          : fallbackAvatar(name),
      createdAt,
    });
  });

  return entries.reverse();
}

export const ReviewsSection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  const [sheetReviews, setSheetReviews] = useState<ReviewEntry[]>([]);
  // In-memory only for instant optimistic UI after submit; Google Sheet is source of truth on load
  const [optimisticReviews, setOptimisticReviews] = useState<ReviewEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [sheetAccessible, setSheetAccessible] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);

  // Search & Blur-Transition Spotlight Popup
  const [searchQuery, setSearchQuery] = useState('');
  const [spotlightReview, setSpotlightReview] = useState<ReviewEntry | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Open review form automatically when visiting /?review=1 or #write-review
  const [modalOpen, setModalOpen] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('review') === '1' || window.location.hash === '#write-review';
  });

  const fetchSheetReviews = async (signal?: AbortSignal) => {
    try {
      const res = await fetch(getGvizUrl(), { signal, cache: 'no-store' });
      const text = await res.text();
      if (!res.ok || text.includes('accounts.google.com') || text.includes('<!DOCTYPE html>')) {
        setSheetAccessible(false);
        return;
      }
      const parsed = parseGvizJson(text);
      setSheetReviews(parsed);
      setSheetAccessible(true);
    } catch {
      if (!signal?.aborted) setSheetAccessible(false);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  };

  useEffect(() => {
    // Clear any legacy localStorage cache so deletions in Google Sheet always reflect immediately
    try {
      localStorage.removeItem('shravan_portfolio_reviews_v1');
    } catch {
      // Ignore
    }

    const controller = new AbortController();
    fetchSheetReviews(controller.signal);
    return () => controller.abort();
  }, []);

  const allReviews = useMemo(() => {
    const seen = new Set<string>();
    const combined: ReviewEntry[] = [];
    for (const item of [...optimisticReviews, ...sheetReviews]) {
      const key = `${item.name.trim().toLowerCase()}::${item.message.trim().toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      combined.push(item);
    }
    return combined;
  }, [optimisticReviews, sheetReviews]);

  const filteredReviews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allReviews;
    return allReviews.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.role.toLowerCase().includes(q) ||
        r.message.toLowerCase().includes(q)
    );
  }, [allReviews, searchQuery]);

  // Subtle auto-scroll carousel when idle and multiple cards exist
  useEffect(() => {
    if (prefersReduced || isPaused || searchQuery.trim() || filteredReviews.length <= 1) return;
    const el = trackRef.current;
    if (!el) return;

    const timer = window.setInterval(() => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 4) return;
      if (el.scrollLeft >= maxScroll - 8) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: 360, behavior: 'smooth' });
      }
    }, 3600);

    return () => window.clearInterval(timer);
  }, [prefersReduced, isPaused, searchQuery, filteredReviews.length]);

  useEffect(() => {
    if (!spotlightReview) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSpotlightReview(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [spotlightReview]);

  const handleSubmitted = (entry: ReviewEntry) => {
    setOptimisticReviews((prev) => [entry, ...prev]);
    // Re-sync with Google Sheet shortly after Apps Script appends the row
    window.setTimeout(() => {
      fetchSheetReviews();
    }, 1800);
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

  const scrollCarousel = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    soundEngine.playTick(480, 0.035, 0.02);
    el.scrollBy({ left: dir * 380, behavior: 'smooth' });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (filteredReviews.length > 0) {
      soundEngine.playTick(560, 0.05, 0.03);
      setSpotlightReview(filteredReviews[0]);
    }
  };

  return (
    <section
      id="reviews"
      className="relative border-t border-[rgba(18,18,18,0.14)] bg-[#f3f0e7] px-[var(--gutter)] py-20 text-[#121212] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[rgba(18,18,18,0.14)] pb-8 lg:flex-row lg:items-end">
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

        {/* Interactive Search & Carousel Controls Bar */}
        {!loading && allReviews.length > 0 && (
          <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            {/* Search by Name */}
            <form onSubmit={handleSearchSubmit} className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#55524b]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search your name to spotlight your card..."
                aria-label="Search reviews by name"
                className="w-full rounded-full border border-[#121212]/20 bg-[#e8e3d6]/55 py-2.5 pr-10 pl-10 font-mono text-xs text-[#121212] placeholder:text-[#55524b] focus:border-[#121212] focus:bg-[#f3f0e7] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-[#55524b] hover:text-[#121212]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}

              {/* Quick Name Match Dropdown */}
              {searchQuery.trim() && filteredReviews.length > 0 && (
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[10px] text-[#55524b] uppercase">
                    Matches:
                  </span>
                  {filteredReviews.slice(0, 5).map((match) => (
                    <button
                      key={match.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playTick(580, 0.045, 0.03);
                        setSpotlightReview(match);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#121212] px-3 py-1 font-mono text-[11px] text-[#FDF9CF] transition-transform hover:scale-105"
                    >
                      <span>{match.name}</span>
                      <span>↗</span>
                    </button>
                  ))}
                </div>
              )}
            </form>

            {/* Carousel Prev / Next Controls */}
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <span className="mr-2 font-mono text-[11px] text-[#55524b]">
                {filteredReviews.length} {filteredReviews.length === 1 ? 'note' : 'notes'}
              </span>
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Previous reviews"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#121212]/20 bg-[#f3f0e7] text-[#121212] transition-colors hover:bg-[#121212] hover:text-[#FDF9CF]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Next reviews"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#121212]/20 bg-[#f3f0e7] text-[#121212] transition-colors hover:bg-[#121212] hover:text-[#FDF9CF]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Carousel Track or Empty State */}
        {loading ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-48 animate-pulse rounded-sm border border-[#121212]/10 bg-[#e8e3d6]/60"
              />
            ))}
          </div>
        ) : filteredReviews.length > 0 ? (
          <div
            ref={trackRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {filteredReviews.map((rev, idx) => (
              <motion.article
                key={rev.id}
                initial={prefersReduced ? false : { opacity: 0, y: 16, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.3) }}
                whileHover={{ y: -5 }}
                onClick={() => {
                  soundEngine.playTick(540, 0.04, 0.025);
                  setSpotlightReview(rev);
                }}
                className="group flex w-[85vw] shrink-0 cursor-pointer snap-start flex-col justify-between rounded-sm border border-[#121212]/15 bg-[#e8e3d6]/55 p-6 transition-all duration-300 hover:border-[#121212] hover:bg-[#e8e3d6] sm:w-[360px]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Quote className="h-5 w-5 text-[#121212]/35 transition-colors group-hover:text-[#121212]" />
                    <span className="font-mono text-[10px] text-[#55524b] opacity-0 transition-opacity group-hover:opacity-100">
                      Click to expand ↗
                    </span>
                  </div>
                  <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-[#121212]">
                    &ldquo;{rev.message}&rdquo;
                  </p>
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
          <div className="mt-10 rounded-sm border border-dashed border-[#121212]/25 bg-[#e8e3d6]/45 p-8 text-center sm:p-12">
            <p className="font-display text-2xl font-bold text-[#121212]">
              {searchQuery
                ? `No notes matching "${searchQuery}"`
                : 'No notes posted yet—be the first!'}
            </p>
            <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-[#55524b] sm:text-sm">
              {searchQuery
                ? 'Try searching a different name or clear the search filter.'
                : sheetAccessible
                  ? 'Connected to your Google Sheet. Share the friend link or post the first note right now.'
                  : 'Note: Set your Google Sheet Share → "Anyone with the link (Viewer)" so entries appear automatically.'}
            </p>
            <button
              type="button"
              onClick={() => (searchQuery ? setSearchQuery('') : setModalOpen(true))}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#121212] px-6 py-3 font-mono text-xs font-medium text-[#FDF9CF] transition-transform hover:scale-105"
            >
              <span>{searchQuery ? 'Clear Search' : 'Write the First Note →'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Smooth Blur-Transition Spotlight Popup Modal */}
      <AnimatePresence>
        {spotlightReview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSpotlightReview(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0b0c]/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.9, y: 20, filter: 'blur(14px)' }
              }
              animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.92, y: 12, filter: 'blur(10px)' }
              }
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-sm border border-[#121212]/25 bg-[#f3f0e7] p-7 text-[#121212] shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSpotlightReview(null)}
                aria-label="Close spotlight"
                className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full border border-[#121212]/20 hover:bg-[#121212] hover:text-[#FDF9CF]"
              >
                <X className="h-4 w-4" />
              </button>

              <Quote className="h-7 w-7 text-[#121212]/30" />

              <p className="mt-4 font-display text-xl leading-snug font-bold text-[#121212] sm:text-2xl">
                &ldquo;{spotlightReview.message}&rdquo;
              </p>

              <div className="mt-8 flex items-center gap-4 border-t border-[#121212]/12 pt-5">
                <img
                  src={spotlightReview.avatar}
                  alt={spotlightReview.name}
                  className="h-14 w-14 shrink-0 rounded-full border-2 border-[#121212] object-cover"
                />
                <div>
                  <div className="font-display text-lg font-extrabold text-[#121212]">
                    {spotlightReview.name}
                  </div>
                  <div className="font-mono text-xs text-[#55524b]">{spotlightReview.role}</div>
                  {spotlightReview.createdAt && (
                    <div className="mt-0.5 font-mono text-[10px] text-[#55524b]/80">
                      {spotlightReview.createdAt}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ReviewFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmitted={handleSubmitted}
      />
    </section>
  );
};
