import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Process from './components/Process';
import SocialProof from './components/SocialProof';
import Benefits from './components/Benefits';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import CookieBanner from './components/CookieBanner';
import MultiStepForm from './components/MultiStepForm';
import Impressum from './pages/Impressum';
import Datenschutz from './pages/Datenschutz';

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/impressum') {
      setCurrentPage('impressum');
    } else if (path === '/datenschutz') {
      setCurrentPage('datenschutz');
    } else {
      setCurrentPage('home');
    }

    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/impressum') {
        setCurrentPage('impressum');
      } else if (path === '/datenschutz') {
        setCurrentPage('datenschutz');
      } else {
        setCurrentPage('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a[href]') as HTMLAnchorElement;

      if (link && link.href) {
        const url = new URL(link.href);
        if (url.origin === window.location.origin) {
          if (url.pathname === '/impressum' || url.pathname === '/datenschutz') {
            e.preventDefault();
            window.history.pushState({}, '', url.pathname);
            setCurrentPage(url.pathname.slice(1));
            window.scrollTo(0, 0);
          } else if (url.pathname === '/') {
            e.preventDefault();
            window.history.pushState({}, '', '/');
            setCurrentPage('home');
            window.scrollTo(0, 0);
          }
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  if (currentPage === 'impressum') {
    return <Impressum />;
  }

  if (currentPage === 'datenschutz') {
    return <Datenschutz />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation onOpenForm={() => setIsFormOpen(true)} />
      <Hero onOpenForm={() => setIsFormOpen(true)} />
      <ProblemSolution />
      <Services />
      <WhyUs />
      <Process />
      <SocialProof />
      <Benefits />
      <FAQ />
      <CTA onOpenForm={() => setIsFormOpen(true)} />
      <Contact onOpenForm={() => setIsFormOpen(true)} />
      <Footer />
      <WhatsAppButton />
      <CookieBanner />
      <MultiStepForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </div>
  );
}

export default App;
