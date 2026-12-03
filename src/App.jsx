import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import LegalModal from './components/LegalModal';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';

function getPageFromLocation() {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/services') return 'services';
  if (path === '/about') return 'about';
  return 'home';
}

const PAGE_PATHS = {
  home: '/',
  services: '/services',
  about: '/about',
};

export default function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromLocation);
  const [selectedService, setSelectedService] = useState('');
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState(null);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(getPageFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = useCallback((page, sectionId = '') => {
    const targetPath = PAGE_PATHS[page] || '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setCurrentPage(page);

    if (page !== 'home' || !sectionId || sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    requestAnimationFrame(() => {
      setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
    });
  }, []);

  const handleEnquireFromPage = useCallback((serviceTitle = '') => {
    if (serviceTitle) {
      setSelectedService(serviceTitle);
    }
    setConsultationOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      <main>
        {currentPage === 'services' ? (
          <ServicesPage
            onNavigateHome={(sectionId) => handleNavigate('home', sectionId)}
            onEnquireService={handleEnquireFromPage}
          />
        ) : currentPage === 'about' ? (
          <AboutPage
            onNavigateHome={(sectionId) => handleNavigate('home', sectionId)}
            onNavigateServices={() => handleNavigate('services')}
            onOpenConsultation={() => setConsultationOpen(true)}
          />
        ) : (
          <HomePage
            selectedService={selectedService}
            onSelectService={setSelectedService}
            onOpenConsultation={() => setConsultationOpen(true)}
            onNavigateToServices={() => handleNavigate('services')}
            onNavigateToAbout={() => handleNavigate('about')}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenLegal={setLegalModalType}
      />

      <ConsultationModal
        open={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        initialService={selectedService}
      />
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />
      <ScrollToTop />
    </div>
  );
}
