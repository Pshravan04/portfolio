import { Suspense, lazy, useEffect, useRef, useCallback, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IntroPreloader } from '@/components/layout/IntroPreloader';
import { TopNav } from '@/components/layout/TopNav';
import { ProjectModal } from '@/components/layout/ProjectModal';
import { HeroSection } from '@/components/hero/HeroSection';

const DecideSection = lazy(() =>
  import('@/components/sections/DecideSection').then((m) => ({ default: m.DecideSection }))
);
const TeamAboutSection = lazy(() =>
  import('@/components/sections/TeamAboutSection').then((m) => ({ default: m.TeamAboutSection }))
);
const WorkSection = lazy(() =>
  import('@/components/sections/WorkSection').then((m) => ({ default: m.WorkSection }))
);
const ProcessSection = lazy(() =>
  import('@/components/sections/ProcessSection').then((m) => ({ default: m.ProcessSection }))
);
const GitHubSection = lazy(() =>
  import('@/components/sections/GitHubSection').then((m) => ({ default: m.GitHubSection }))
);
const ReviewsSection = lazy(() =>
  import('@/components/sections/ReviewsSection').then((m) => ({ default: m.ReviewsSection }))
);
const ContactSection = lazy(() =>
  import('@/components/sections/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const Footer = lazy(() =>
  import('@/components/layout/Footer').then((m) => ({ default: m.Footer }))
);

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = useCallback(() => {
    setModalOpen(true);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((href: string) => {
    const target = document.querySelector(href);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-svh bg-[#f3f0e7] text-[#121212]">
      <IntroPreloader />
      <TopNav onNavigate={handleNavigate} />

      <main className="relative z-10 bg-[#f3f0e7]">
        <HeroSection onNavigate={handleNavigate} onOpenModal={openModal} />

        <Suspense fallback={<div className="h-32" />}>
          <DecideSection />
          <TeamAboutSection />
          <WorkSection onOpenModal={openModal} />
          <ProcessSection />
          <GitHubSection />
          <ReviewsSection />
          <ContactSection onOpenModal={openModal} />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer onBackToTop={handleBackToTop} onOpenModal={openModal} />
      </Suspense>

      <ProjectModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

export default App;
