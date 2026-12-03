import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { soundEngine } from '@/utils/sound';

interface TopNavProps {
  onNavigate: (href: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#team' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

const SECTION_MAP: { id: string; navHref: string }[] = [
  { id: 'top', navHref: '#top' },
  { id: 'decide', navHref: '#top' },
  { id: 'team', navHref: '#team' },
  { id: 'work', navHref: '#work' },
  { id: 'process', navHref: '#process' },
  { id: 'contact', navHref: '#contact' },
];

export const TopNav: React.FC<TopNavProps> = ({ onNavigate }) => {
  const [activeHref, setActiveHref] = useState('#top');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateActiveSection = () => {
      const triggerY = window.innerHeight * 0.35;
      let current = '#top';

      for (const item of SECTION_MAP) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = item.navHref;
        }
      }

      setActiveHref((prev) => (prev === current ? prev : current));
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setActiveHref(href);
    soundEngine.playTick(480, 0.04, 0.025);
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="pointer-events-none fixed top-0 left-0 right-0 z-40 px-[var(--gutter)] pt-4">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
        {/* Left Floating Brand Pill */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-[#121212]/12 bg-[#f3f0e7]/90 px-4 py-2 text-xs font-semibold tracking-tight text-[#121212] shadow-sm backdrop-blur-md transition-colors hover:border-[#121212]/30"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#121212]">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M14.5 3.5L5.5 12.5L8.2 15.2L17.2 6.2L14.5 3.5Z" fill="#FDF9CF" />
              <path d="M15.8 8.8L6.8 17.8L9.5 20.5L18.5 11.5L15.8 8.8Z" fill="#FDF9CF" />
            </svg>
          </span>
          <span className="font-display text-sm font-bold tracking-[-0.03em]">
            shravan<span className="font-normal text-[#55524b]">phutane</span>
          </span>
        </a>

        {/* Right Floating Nav Pill Container with Sliding Active Pill */}
        <nav
          className="pointer-events-auto hidden items-center gap-1 rounded-full border border-[#121212]/12 bg-[#f3f0e7]/90 p-1 shadow-sm backdrop-blur-md md:flex"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`relative rounded-full px-4 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                  isActive ? 'text-[#FDF9CF]' : 'text-[#55524b] hover:text-[#121212]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#121212]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle Menu"
          className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-[#121212]/15 bg-[#f3f0e7]/90 text-[#121212] shadow-sm backdrop-blur-md md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto mt-2 overflow-hidden rounded-2xl border border-[#121212]/15 bg-[#f3f0e7] p-3 shadow-lg md:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`rounded-lg px-3 py-2.5 font-mono text-xs uppercase transition-colors ${
                      isActive
                        ? 'bg-[#121212] text-[#FDF9CF]'
                        : 'text-[#121212] hover:bg-[#121212]/10'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
