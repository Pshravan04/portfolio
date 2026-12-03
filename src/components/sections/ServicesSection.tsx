import React from 'react';
import { soundEngine } from '@/utils/sound';

interface ServicesSectionProps {
  onNavigate: (href: string) => void;
}

const SERVICE_TIERS = [
  {
    id: 'frontend-landing',
    title: 'FRONT-END & UI/UX',
    subtitle: 'For startups, founders, and brands launching a high-converting web presence.',
    bullets: [
      'Figma UI/UX design & design systems',
      'React.js, Next.js & Tailwind CSS',
      'GSAP & Framer interactive motion',
      'Responsive across mobile & desktop',
      'Technical SEO & Core Web Vitals',
    ],
    tag: 'UI/UX + FRONTEND',
  },
  {
    id: 'cms-ecommerce',
    title: 'WORDPRESS & SHOPIFY',
    subtitle: 'For growing businesses needing manageable sites or custom e-commerce storefronts.',
    bullets: [
      'Custom WordPress & Elementor builds',
      'Shopify store setup & Liquid code',
      'Product filtering & conversion flows',
      'Speed & on-page SEO optimization',
      'Hostinger, GoDaddy & cloud hosting',
    ],
    tag: 'CMS + E-COMMERCE',
  },
  {
    id: 'fullstack-mern',
    title: 'FULL-STACK MERN',
    subtitle: 'For agencies and teams building custom portals, CRMs, and scalable web apps.',
    bullets: [
      'React.js + Node.js + Express.js',
      'MongoDB, MySQL, Supabase & Firebase',
      'Secure auth & role-based access (RBAC)',
      'Custom REST APIs & admin dashboards',
      'AI-powered workflows & Vercel/Render deploy',
    ],
    tag: 'END-TO-END APP',
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onNavigate }) => {
  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <div className="text-center">
          <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[0.95] tracking-tight text-[#f5f3ef] uppercase">
            CHOOSE YOUR
            <br />
            BUILD LEVEL
          </h2>
        </div>

        {/* 3-Column Sharp-Bordered Architectural Cards (exact reference match) */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICE_TIERS.map((tier) => (
            <div
              key={tier.id}
              className="flex flex-col justify-between border border-white/15 bg-[#0d0d0f] p-7 transition-colors hover:border-[#f3c6d3]/50"
            >
              <div>
                <h3 className="font-display text-2xl tracking-wide text-[#f5f3ef] uppercase">
                  {tier.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#9c9a97]">{tier.subtitle}</p>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-6">
                  {tier.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-xs text-[#d6d3cd]">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#f3c6d3]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/10 pt-6">
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#f5f3ef] uppercase">
                  {tier.tag}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTick(540, 0.04, 0.025);
                    onNavigate('#contact');
                  }}
                  className="rounded-full bg-[#f3c6d3] px-5 py-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#0a0a0b] uppercase transition-transform hover:scale-105"
                >
                  START NOW
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
