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
import { BUSINESS } from './data/business';

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '');

function isHomePath(pathname: string) {
  const normalized = pathname.replace(/\/$/, '') || '/';
  return (
    normalized === '/' ||
    normalized === '/index.html' ||
    (BASE_PATH !== '' && (normalized === BASE_PATH || normalized === `${BASE_PATH}/index.html`))
  );
}

export function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const isNotFound = !isHomePath(pathname);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const title = isNotFound
      ? `Page Not Found | ${BUSINESS.name}`
      : `${BUSINESS.name} | Electrical Contractor in Airdrie, AB`;
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        isNotFound
          ? `The requested page was not found. Contact ${BUSINESS.name} in Airdrie, Alberta at ${BUSINESS.phone}.`
          : `${BUSINESS.name} provides reliable residential and commercial electrical contracting services in Airdrie, Alberta and surrounding communities. Call ${BUSINESS.phone}.`
      );
    }
  }, [isNotFound]);

  const handleOpenQuote = (serviceTitle = '') => {
    setSelectedService(serviceTitle);
    setQuoteOpen(true);
  };

  const handleNavigateHome = (hash?: string) => {
    if (!isHomePath(window.location.pathname)) {
      window.history.pushState({}, '', hash ? `${import.meta.env.BASE_URL}${hash}` : import.meta.env.BASE_URL);
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const docWithVT = document as Document & { startViewTransition?: (cb: () => void) => void };
      if (!prefersReduced && typeof docWithVT.startViewTransition === 'function') {
        docWithVT.startViewTransition(() => setPathname(import.meta.env.BASE_URL));
      } else {
        setPathname(import.meta.env.BASE_URL);
      }
    } else if (hash) {
      window.history.replaceState({}, '', hash);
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
        onRequestQuote={handleOpenQuote}
        onNavigateHome={handleNavigateHome}
      />

      <main className="flex-1 flex flex-col">
        {isNotFound ? (
          <NotFoundPage onGoHome={handleNavigateHome} />
        ) : (
          <>
            <Hero onRequestQuote={() => handleOpenQuote()} />
            <TrustBar />
            <ServicesSection onRequestQuote={handleOpenQuote} />
            <ProblemSolutionSection onRequestQuote={() => handleOpenQuote()} />
            <HowItWorksSection />
            <ProjectsSection />
            <ReviewsSection />
            <FaqSection onRequestQuote={() => handleOpenQuote()} />
            <FinalCtaSection onRequestQuote={() => handleOpenQuote()} />
          </>
        )}
      </main>

      <Footer onNavigateHome={handleNavigateHome} />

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