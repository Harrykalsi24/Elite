import { useEffect, useState } from 'react';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { ProblemSolutionSection } from './components/ProblemSolutionSection';
import { ProjectsSection } from './components/ProjectsSection';
import { QuoteModal } from './components/QuoteModal';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { TrustBar } from './components/TrustBar';
import { AboutPage } from './components/pages/AboutPage';
import { ContactPage } from './components/pages/ContactPage';
import { CustomCabinetsPage } from './components/pages/CustomCabinetsPage';
import { ProductsPage } from './components/pages/ProductsPage';
import { ResourcesPage } from './components/pages/ResourcesPage';
import { BUSINESS } from './data/business';
import { buildHref, resolveRoute, ROUTES, type AppRoute } from './data/routes';

export function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const currentRoute: AppRoute = resolveRoute(pathname);
  const isNotFound = currentRoute === 'not-found';

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = isNotFound ? null : ROUTES[currentRoute];
    document.title = meta ? meta.title : `Page Not Found | ${BUSINESS.name}`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        meta
          ? meta.description
          : `The requested page was not found. Contact ${BUSINESS.name} in Airdrie, Alberta at ${BUSINESS.phone}.`
      );
    }
  }, [currentRoute, isNotFound]);

  const handleOpenQuote = (serviceTitle = '') => {
    setSelectedService(serviceTitle);
    setQuoteOpen(true);
  };

  const handleNavigate = (route: AppRoute, hash?: string) => {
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
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2EC] text-[#171717] overflow-x-clip">
      <Navbar
        currentRoute={currentRoute}
        onRequestQuote={handleOpenQuote}
        onNavigate={handleNavigate}
      />

      <main className="flex-1 flex flex-col">
        {currentRoute === 'home' && (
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
        )}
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
      </main>

      <Footer onNavigate={handleNavigate} />

      <QuoteModal
        key={selectedService}
        isOpen={quoteOpen}
        initialService={selectedService}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  );
}

export default App;
