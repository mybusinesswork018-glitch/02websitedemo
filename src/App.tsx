import { lazy, Suspense, useEffect } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { SectionDivider } from './components/SectionDivider';

const loadAbout = () => import('./components/AboutSection').then((m) => ({ default: m.AboutSection }));
const loadShowcase = () => import('./components/FoodShowcase').then((m) => ({ default: m.FoodShowcase }));
const loadMenu = () => import('./components/MenuSection').then((m) => ({ default: m.MenuSection }));
const loadGallery = () => import('./components/GallerySection').then((m) => ({ default: m.GallerySection }));
const loadReviews = () => import('./components/ReviewsSection').then((m) => ({ default: m.ReviewsSection }));
const loadReserve = () => import('./components/ReservationSection').then((m) => ({ default: m.ReservationSection }));
const loadContact = () => import('./components/ContactSection').then((m) => ({ default: m.ContactSection }));
const loadFooter = () => import('./components/Footer').then((m) => ({ default: m.Footer }));

const AboutSection = lazy(loadAbout);
const FoodShowcase = lazy(loadShowcase);
const MenuSection = lazy(loadMenu);
const GallerySection = lazy(loadGallery);
const ReviewsSection = lazy(loadReviews);
const ReservationSection = lazy(loadReserve);
const ContactSection = lazy(loadContact);
const Footer = lazy(loadFooter);

function SectionPlaceholder({ id, dark = false }: { id: string; dark?: boolean }) {
  return (
    <div
      id={id}
      aria-hidden="true"
      className={`min-h-[420px] ${dark ? 'bg-[#0E241C]' : 'bg-[#F6F2EA]'}`}
    />
  );
}

export default function App() {
  useEffect(() => {
    const prefetchUpper = () => {
      void loadAbout();
      void loadShowcase();
    };

    const prefetchLower = () => {
      void loadMenu();
      void loadGallery();
      void loadReviews();
      void loadReserve();
      void loadContact();
      void loadFooter();
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let lowerTimer = 0;
    if (typeof win.requestIdleCallback === 'function') {
      const upperId = win.requestIdleCallback(prefetchUpper, { timeout: 1800 });
      const lowerId = win.requestIdleCallback(
        () => {
          lowerTimer = window.setTimeout(prefetchLower, 900);
        },
        { timeout: 3000 }
      );
      return () => {
        win.cancelIdleCallback?.(upperId);
        win.cancelIdleCallback?.(lowerId);
        if (lowerTimer) window.clearTimeout(lowerTimer);
      };
    }

    const upperTimer = window.setTimeout(prefetchUpper, 1400);
    lowerTimer = window.setTimeout(prefetchLower, 2800);
    return () => {
      window.clearTimeout(upperTimer);
      window.clearTimeout(lowerTimer);
    };
  }, []);

  return (
    <LanguageProvider>
      <div className="min-h-screen w-full min-w-0 overflow-x-clip flex flex-col bg-[#F6F2EA] text-[#181A18]">
        <ScrollProgressBar />
        <Navbar />
        <main className="flex-1 min-w-0">
          <Hero />
          <SectionDivider variant="hero-to-about" />
          <Suspense fallback={<SectionPlaceholder id="about" />}>
            <AboutSection />
          </Suspense>
          <SectionDivider variant="about-to-showcase" />
          <Suspense fallback={<SectionPlaceholder id="showcase" dark />}>
            <FoodShowcase />
          </Suspense>
          <SectionDivider variant="showcase-to-menu" />
          <Suspense fallback={<SectionPlaceholder id="menu" />}>
            <MenuSection />
          </Suspense>
          <SectionDivider variant="menu-to-gallery" />
          <Suspense fallback={<SectionPlaceholder id="gallery" />}>
            <GallerySection />
          </Suspense>
          <SectionDivider variant="gallery-to-reviews" />
          <Suspense fallback={<SectionPlaceholder id="reviews" dark />}>
            <ReviewsSection />
          </Suspense>
          <SectionDivider variant="reviews-to-reserve" />
          <Suspense fallback={<SectionPlaceholder id="reserve" />}>
            <ReservationSection />
          </Suspense>
          <SectionDivider variant="reserve-to-contact" />
          <Suspense fallback={<SectionPlaceholder id="contact" />}>
            <ContactSection />
          </Suspense>
        </main>
        <SectionDivider variant="contact-to-footer" />
        <Suspense fallback={<div className="min-h-[240px] bg-[#081712]" aria-hidden="true" />}>
          <Footer />
        </Suspense>
        <FloatingWhatsAppButton />
      </div>
    </LanguageProvider>
  );
}
