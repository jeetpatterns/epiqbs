import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { NAV_LINKS } from '../data/companyData';

export default function Navbar({
  currentPage = 'home',
  onNavigate,
  onOpenConsultation,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      setScrollProgress(pct);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const handleNavClick = (event, link) => {
    event.preventDefault();
    setMobileOpen(false);
    if (onNavigate) {
      const sectionId = link.href.replace('#', '');
      onNavigate(link.page, sectionId);
    }
  };

  const handleOpenConsult = () => {
    setMobileOpen(false);
    if (onOpenConsultation) {
      onOpenConsultation();
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 backdrop-blur-md ${
        scrolled
          ? 'border-sky-200/80 bg-white/95 shadow-[0_8px_28px_-10px_rgba(14,121,209,0.2)]'
          : 'border-sky-100/90 bg-white/90 shadow-none'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            if (onNavigate) onNavigate('home', 'home');
          }}
          aria-label="EPIQ Business Solutions Home"
          className="shrink-0"
        >
          <BrandLogo variant="light" />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive =
              (link.page === 'services' && currentPage === 'services') ||
              (link.page === 'about' && currentPage === 'about') ||
              (link.href === '#home' && currentPage === 'home');
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className={`text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-[#0b72c6]'
                    : 'text-slate-700 hover:text-[#0b72c6]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <button
            type="button"
            onClick={handleOpenConsult}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1188e6] to-[#085db0] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-600/30 transition hover:-translate-y-0.5 hover:brightness-105"
          >
            Get in Touch
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-50 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Scroll progress bar */}
      <div
        aria-hidden="true"
        className="h-[2.5px] bg-gradient-to-r from-[#38bdf8] via-[#0e83df] to-[#085fb3] transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const isActive =
                (link.page === 'services' && currentPage === 'services') ||
                (link.page === 'about' && currentPage === 'about');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-sky-50 text-[#0b72c6]'
                      : 'text-slate-700 hover:bg-sky-50 hover:text-[#0b72c6]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={handleOpenConsult}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#1188e6] to-[#085db0] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-600/25"
            >
              Get in Touch
              <ArrowRight className="h-4 w-4" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
