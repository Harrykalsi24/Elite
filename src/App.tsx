import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import { ProblemSolutionSection } from './components/ProblemSolutionSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { TrustBar } from './components/TrustBar';
import { BUSINESS } from './data/business';
import { buildHref, resolveRoute, ROUTES, type AppRoute } from './data/routes';
import { loadUserPreferences, recordVisit, saveRouteScroll, saveUserPreferences } from './utils/session';

const loadCustomCabinets = () =>
  import('./components/pages/CustomCabinetsPage').then((m) => ({ default: m.CustomCabinetsPage }));
const loadProducts = () =>
  import('./components/pages/ProductsPage').then((m) => ({ default: m.ProductsPage }));
const loadResources = () =>
  import('./components/pages/ResourcesPage').then((m) => ({ default: m.ResourcesPage }));
const loadAbout = () =>
  import('./components/pages/AboutPage').then((m) => ({ default: m.AboutPage }));
const loadContact = () =>
  import('./components/pages/ContactPage').then((m) => ({ default: m.ContactPage }));
const loadNotFound = () =>
  import('./components/NotFoundPage').then((m) => ({ default: m.NotFoundPage }));
const loadQuoteModal = () =>
  import('./components/QuoteModal').then((m) => ({ default: m.QuoteModal }));

const CustomCabinetsPage = lazy(loadCustomCabinets);
const ProductsPage = lazy(loadProducts);
const ResourcesPage = lazy(loadResources);
const AboutPage = lazy(loadAbout);
const ContactPage = lazy(loadContact);
const NotFoundPage = lazy(loadNotFound);
const QuoteModal = lazy(loadQuoteModal);

const SITE_ORIGIN = 'https://eliteelectricalgroup.ca';

function PageFallback() {
  return (
    <div className="min-h-[60vh] bg-[#F5F2EC] flex items-center justify-center px-6" aria-busy="true">
      <div className="w-8 h-8 rounded-full border-2 border-[#DCD7CE] border-t-[#B18A4A] animate-spin" />
    </div>
  );
}

function prefetchRoute(route: AppRoute): void {
  if (route === 'custom-cabinets') void loadCustomCabinets();
  else if (route === 'products') void loadProducts();
  else if (route === 'resources') void loadResources();
  else if (route === 'about') void loadAbout();
  else if (route === 'contact') void loadContact();
}

export function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const currentRoute: AppRoute = resolveRoute(pathname);
  const isNotFound = currentRoute === 'not-found';

  // Record visit, ensure revisit session cookie, and restore scroll position on reload/revisit
  useEffect(() => {
    recordVisit();
    const prefs = loadUserPreferences();
    if (!window.location.hash) {
      const savedY = prefs.scrollPositions[currentRoute];
      if (typeof savedY === 'number' && savedY > 0) {
        requestAnimationFrame(() => {
          window.scrollTo({ top: savedY, behavior: 'auto' });
        });
      }
    }
    // Run only on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist last visited route + scroll position
  useEffect(() => {
    if (!isNotFound) {
      saveUserPreferences({ lastRoute: currentRoute });
    }
    let timer: number | undefined;
    const handleScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        saveRouteScroll(currentRoute, window.scrollY);
      }, 200);
    };
    const handlePageHide = () => {
      saveRouteScroll(currentRoute, window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pagehide', handlePageHide);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pagehide', handlePageHide);
    };
  }, [currentRoute, isNotFound]);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync SEO meta tags, canonical URL, and Open Graph per route
  useEffect(() => {
    const meta = isNotFound ? null : ROUTES[currentRoute];
    const title = meta ? meta.title : `Page Not Found | ${BUSINESS.name}`;
    const description = meta
      ? meta.description
      : `The requested page was not found. Contact ${BUSINESS.name} in Airdrie, Alberta at ${BUSINESS.phone}.`;
    const canonicalHref = meta ? `${SITE_ORIGIN}${buildHref(meta.path)}` : `${SITE_ORIGIN}${buildHref('/')}`;

    document.title = title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', canonicalHref);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalHref);
  }, [currentRoute, isNotFound]);

  const handleOpenQuote = useCallback((serviceTitle = '') => {
    void loadQuoteModal();
    setSelectedService(serviceTitle);
    setQuoteOpen(true);
  }, []);

  const handleNavigate = useCallback((route: AppRoute, hash?: string) => {
    const targetPath = route === 'not-found' ? '/' : ROUTES[route].path;
    const nextHref = buildHref(targetPath, hash);
    const sameRoute = resolveRoute(window.location.pathname) === route;

    if (!sameRoute) {
      window.history.pushState({}, '', nextHref);
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const docWithVT = document as Document & { startViewTransition?: (cb: () => void) => void };
      if (!prefersReduced && typeof docWithVT.startViewTransition === 'function') {
        docWithVT.startViewTransition(() => setPathname(nextHref.split('#')[0]));
      } else {
        setPathname(nextHref.split('#')[0]);
      }
    } else if (hash) {
      window.history.replaceState({}, '', nextHref);
    }

    if (hash) {
      requestAnimationFrame(() => {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2EC] text-[#171717] overflow-x-clip">
      <Navbar
        currentRoute={currentRoute}
        onRequestQuote={handleOpenQuote}
        onNavigate={handleNavigate}
        onPrefetch={prefetchRoute}
      />

      <main className="flex-1 flex flex-col">
        {currentRoute === 'home' ? (
          <>
            <Hero onRequestQuote={() => handleOpenQuote()} />
            <TrustBar />
            <ServicesSection
              onRequestQuote={handleOpenQuote}
              onOpenCustomCabinets={() => handleNavigate('custom-cabinets')}
            />
            <ProblemSolutionSection onRequestQuote={() => handleOpenQuote()} />
            <HowItWorksSection />
            <ProjectsSection />
            <ReviewsSection />
            <FaqSection onRequestQuote={() => handleOpenQuote()} />
            <FinalCtaSection onRequestQuote={() => handleOpenQuote()} />
          </>
        ) : (
          <Suspense fallback={<PageFallback />}>
            {currentRoute === 'custom-cabinets' && (
              <CustomCabinetsPage onRequestQuote={handleOpenQuote} onNavigate={handleNavigate} />
            )}
            {currentRoute === 'products' && (
              <ProductsPage onRequestQuote={handleOpenQuote} onNavigate={handleNavigate} />
            )}
            {currentRoute === 'resources' && (
              <ResourcesPage onRequestQuote={handleOpenQuote} onNavigate={handleNavigate} />
            )}
            {currentRoute === 'about' && (
              <AboutPage onRequestQuote={handleOpenQuote} onNavigate={handleNavigate} />
            )}
            {currentRoute === 'contact' && <ContactPage />}
            {currentRoute === 'not-found' && (
              <NotFoundPage onGoHome={() => handleNavigate('home')} />
            )}
          </Suspense>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      {quoteOpen && (
        <Suspense fallback={null}>
          <QuoteModal
            key={selectedService}
            isOpen={quoteOpen}
            initialService={selectedService}
            onClose={() => setQuoteOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
