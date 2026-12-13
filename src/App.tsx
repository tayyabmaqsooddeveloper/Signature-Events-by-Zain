import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar, type PageRoute } from './components/Navbar';
import type { StageTheme } from './three/FastLuxuryStage';
import { SceneCanvas } from './three/SceneCanvas';

const HomePage = lazy(() => import('./pages/HomePage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const BookPage = lazy(() => import('./pages/BookPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

const VALID_ROUTES = new Set<PageRoute>(['home', 'services', 'portfolio', 'about', 'book', 'contact']);

function getRouteFromHash(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase() as PageRoute;
  return VALID_ROUTES.has(raw) ? raw : 'home';
}

function PageLoader() {
  return (
    <div className="relative z-10 min-h-[75vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 rounded-full border-2 border-[#d4af6e]/25 border-t-[#d4af6e] animate-spin" />
        <span className="text-xs uppercase tracking-[0.2em] text-[#d4af6e]">Loading Atelier</span>
      </div>
    </div>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(() => getRouteFromHash());
  const [stageTheme, setStageTheme] = useState<StageTheme>('wedding');
  const [preselectedService, setPreselectedService] = useState<string>('');

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback((page: PageRoute) => {
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleBookService = useCallback(
    (serviceTitle: string) => {
      setPreselectedService(serviceTitle);
      navigateTo('book');
    },
    [navigateTo],
  );

  return (
    <div className="relative min-h-screen flex flex-col bg-[#070709] text-[#ece7df] selection:bg-[#d4af6e]/30 selection:text-[#f6e5c0]">
      {/* High-FPS 3D Architectural Stage (Full Stage on Home, Lightweight Ambient on Sub-pages) */}
      <SceneCanvas mode={activePage === 'home' ? 'stage' : 'ambient'} theme={stageTheme} />

      {/* Top Navigation */}
      <Navbar activePage={activePage} onNavigate={navigateTo} />

      {/* Active Page Content (Code-Split per Route) */}
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          {activePage === 'home' && (
            <HomePage
              stageTheme={stageTheme}
              onChangeStageTheme={setStageTheme}
              onNavigate={navigateTo}
              onBookService={handleBookService}
            />
          )}
          {activePage === 'services' && <ServicesPage onBookService={handleBookService} />}
          {activePage === 'portfolio' && <PortfolioPage onCommissionSimilar={handleBookService} />}
          {activePage === 'about' && <AboutPage onNavigate={navigateTo} />}
          {activePage === 'book' && <BookPage preselectedEventType={preselectedService} />}
          {activePage === 'contact' && <ContactPage onNavigate={navigateTo} />}
        </Suspense>
      </main>

      <Footer onNavigate={navigateTo} onBookService={handleBookService} />
    </div>
  );
}
