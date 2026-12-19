import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { navigationItems } from './data/portfolioData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PhotographyGrid from './components/PhotographyGrid';
import AdvertisingCSR from './components/AdvertisingCSR';
import Branding from './components/Branding';
import SocialMedia from './components/SocialMedia';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const progressBarRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateProgress = (progress) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.min(
          1,
          Math.max(0, progress)
        )})`;
      }
    };

    if (prefersReduced) {
      updateProgress(0);
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on('scroll', ({ progress }) => {
      updateProgress(progress);
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Pause Lenis whenever overlays lock background scrolling
    const syncScrollLock = () => {
      if (document.body.classList.contains('no-scroll')) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };
    syncScrollLock();

    const bodyObserver = new MutationObserver(syncScrollLock);
    bodyObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ['class'],
    });

    // Smooth anchor navigation accounting for floating navbar offset
    const handleAnchorClick = (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;

      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;

      const target = document.getElementById(hash.slice(1));
      if (!target) return;

      event.preventDefault();
      const offset = hash === '#home' ? 0 : -88;

      if (document.body.classList.contains('no-scroll')) {
        document.body.classList.remove('no-scroll');
        lenis.start();
      }
      lenis.scrollTo(target, { offset, duration: 1.05 });

      if (window.history?.pushState) {
        window.history.pushState(null, '', hash);
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      bodyObserver.disconnect();
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const sectionIds = navigationItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        ref={progressBarRef}
        className="scroll-progress"
        aria-hidden="true"
      />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero />
        <PhotographyGrid />
        <AdvertisingCSR />
        <Branding />
        <SocialMedia />
      </main>

      <Footer />
    </>
  );
}
