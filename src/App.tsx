import { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { StickyContactBar } from '@/components/StickyContactBar';
import { HomePage } from '@/pages/HomePage';
import { ServicesPage } from '@/pages/ServicesPage';
import { trackPageView } from '@/lib/tracking';

function getRoute(): string {
  const hash = window.location.hash;
  if (hash.startsWith('#/services')) return '/services';
  return '/';
}

function Router() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    function onHashChange() {
      setRoute(getRoute());
    }
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    trackPageView(route);
  }, [route]);

  return route === '/services' ? <ServicesPage /> : <HomePage />;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <Router />
      </main>
      <Footer />
      <StickyContactBar />
    </div>
  );
}
