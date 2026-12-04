import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SiteNav } from '../components/SiteNav';
import { Home } from '../features/home/Home';
import { Immersion } from '../features/immersion/Immersion';
import { Portal } from '../features/portal/Portal';
import { Admin } from '../features/admin/Admin';
import { Footer } from '../components/Footer';
import { AboutPage, CertificateVerifyPage, ContactPage, LegalPage, ProgramsPage } from '../features/public/Pages';
import { prefersReducedMotion } from '../animations/motion';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const location = useLocation();

  useEffect(() => {
    const reducedMotion = prefersReducedMotion();
    if (reducedMotion) return;

    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    const onScroll = () => ScrollTrigger.update();
    const raf = (time: number) => lenis.raf(time * 1000);

    lenis.on('scroll', onScroll);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off('scroll', onScroll);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    ScrollTrigger.refresh();
  }, [location.pathname]);

  useEffect(() => {
    if (!location.hash) return;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  const isWorkspace = location.pathname.startsWith('/portal') || location.pathname.startsWith('/admin');

  return (
    <>
      {!isWorkspace && <SiteNav />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/immersion" element={<Immersion />} />
          <Route path="/universities" element={<Immersion />} />
          <Route path="/portal/*" element={<Portal />} />
          <Route path="/admin/*" element={<Admin />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<LegalPage kind="privacy" />} />
          <Route path="/terms" element={<LegalPage kind="terms" />} />
          <Route path="/verify-certificate" element={<CertificateVerifyPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      {!isWorkspace && <Footer />}
    </>
  );
}
