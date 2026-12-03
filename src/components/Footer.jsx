import { Mail, MapPin, Phone, User } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { CONTACT_INFO } from '../data/companyData';

const CURRENT_YEAR = new Date().getFullYear();

const QUICK_LINKS = [
  { label: 'Home', href: '#home', page: 'home' },
  { label: 'Services', href: '/services', page: 'services' },
  { label: 'About Us', href: '/about', page: 'about' },
  { label: 'Contact', href: '#contact', page: 'home' },
];

export default function Footer({ onNavigate, onOpenLegal }) {
  const handleLinkClick = (event, link) => {
    event.preventDefault();
    if (onNavigate) {
      const sectionId = link.href.startsWith('#') ? link.href.slice(1) : '';
      onNavigate(link.page, sectionId);
    }
  };

  return (
    <footer className="bg-[#081a35] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-11 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) onNavigate('home', 'home');
              }}
              aria-label="EPIQ Business Solutions Home"
              className="inline-block"
            >
              <BrandLogo variant="dark" size="lg" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300/90">
              Complete business solutions for HR, IT, insurance, recruitment, and workplace
              safety. Get started with EPIQ today.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link)}
                    className="text-slate-300 transition hover:text-sky-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-white">Get in Touch</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2.5">
                <User className="h-4 w-4 shrink-0 text-sky-400" />
                <span>{CONTACT_INFO.contactPerson}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-sky-400" />
                <a href={CONTACT_INFO.primaryPhoneHref} className="hover:text-white">
                  {CONTACT_INFO.primaryPhone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-sky-400" />
                <a href={CONTACT_INFO.secondaryPhoneHref} className="hover:text-white">
                  {CONTACT_INFO.secondaryPhoneSingle}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-sky-400" />
                <a href={`mailto:${CONTACT_INFO.infoEmail}`} className="hover:text-white">
                  {CONTACT_INFO.infoEmail}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-sky-400" />
                <span>{CONTACT_INFO.shortAddress}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>&copy; {CURRENT_YEAR} EPIQ Business Solutions. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenLegal && onOpenLegal('privacy')}
              className="transition hover:text-white"
            >
              Privacy Policy
            </button>
            <span className="text-slate-600">|</span>
            <button
              type="button"
              onClick={() => onOpenLegal && onOpenLegal('terms')}
              className="transition hover:text-white"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
