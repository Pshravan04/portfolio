import React from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { soundEngine } from '@/utils/sound';

interface FooterProps {
  onBackToTop: () => void;
  onOpenModal: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC<FooterProps> = ({ onBackToTop, onOpenModal }) => {
  return (
    <footer className="relative z-0 flex min-h-[75svh] flex-col justify-between overflow-hidden bg-[#121212] px-[var(--gutter)] pt-20 pb-0 text-[#f3f0e7]">
      <div className="mx-auto w-full max-w-[1440px]">
        {/* Top Row: Write to me + Back to top */}
        <div className="flex flex-wrap items-start justify-between gap-6 border-b border-white/15 pb-12">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#8d897e] uppercase">
              Write to me
            </p>
            <a
              href={`mailto:${PORTFOLIO_DATA.contact.email}`}
              className="mt-2 block font-display text-2xl font-bold tracking-tight text-[#f3f0e7] transition-colors hover:text-[#ff5b2e] sm:text-4xl"
            >
              {PORTFOLIO_DATA.contact.email}
            </a>
            <a
              href={`tel:${PORTFOLIO_DATA.contact.phone}`}
              className="mt-2 inline-block font-mono text-xs text-[#8d897e] transition-colors hover:text-[#f3f0e7]"
            >
              {PORTFOLIO_DATA.contact.phoneDisplay}
            </a>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                soundEngine.playTick(560, 0.04, 0.025);
                onOpenModal();
              }}
              className="rounded-full bg-[#FDF9CF] px-5 py-2 font-mono text-xs font-semibold text-[#121212] transition-transform hover:scale-105"
            >
              Start a Project →
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTick(560, 0.04, 0.025);
                onBackToTop();
              }}
              className="font-mono text-xs tracking-[0.08em] text-[#f3f0e7] uppercase transition-colors hover:text-[#FDF9CF]"
            >
              Back to top ↑
            </button>
          </div>
        </div>

        {/* Links Columns */}
        <div className="grid grid-cols-2 gap-8 py-12 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#8d897e] uppercase">
              Navigation
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="#top" className="hover:text-[#ff5b2e]">Home</a></li>
              <li><a href="#decide" className="hover:text-[#ff5b2e]">How I Think</a></li>
              <li><a href="#team" className="hover:text-[#ff5b2e]">About &amp; Experience</a></li>
              <li><a href="#work" className="hover:text-[#ff5b2e]">Selected Work</a></li>
              <li><a href="#process" className="hover:text-[#ff5b2e]">The Path</a></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#8d897e] uppercase">
              Connect
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="https://www.google.com/search?q=who+is+shravan+phutane%3F"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ff5b2e]"
                >
                  Google Search
                </a>
              </li>
              <li>
                <a
                  href={PORTFOLIO_DATA.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ff5b2e]"
                >
                  Instagram
                </a>
              </li>
              <li>
                <span className="font-mono text-xs text-[#8d897e]">
                  {PORTFOLIO_DATA.contact.handle}
                </span>
              </li>
              <li>
                <a href={`mailto:${PORTFOLIO_DATA.contact.email}`} className="hover:text-[#ff5b2e]">
                  Email
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#8d897e] uppercase">
              Location
            </p>
            <p className="mt-3 text-sm text-[#e9e6dc]">{PORTFOLIO_DATA.identity.location}</p>
            <p className="mt-1 font-mono text-xs text-[#8d897e]">
              © {CURRENT_YEAR} Shravan Phutane
            </p>
          </div>
        </div>
      </div>

      {/* Giant Bottom Wordmark */}
      <div
        aria-hidden="true"
        className="mx-auto w-full max-w-[1440px] translate-y-[14%] overflow-hidden text-center font-display text-[clamp(3.2rem,13.5vw,13rem)] leading-[0.82] font-extrabold tracking-[-0.06em] text-[#1e1e1e] select-none"
      >
        shravanWeb
      </div>
    </footer>
  );
};
