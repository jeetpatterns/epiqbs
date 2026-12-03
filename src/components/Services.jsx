import { useState } from 'react';
import {
  ArrowRight,
  GraduationCap,
  HeartPulse,
  Laptop,
  ShieldCheck,
  UserPlus,
  UsersRound,
} from 'lucide-react';
import { INSURANCE_BANNER, SERVICES } from '../data/companyData';
import Reveal from './Reveal';
import ServiceModal from './ServiceModal';

const SERVICE_ICONS = {
  UsersRound,
  ShieldCheck,
  GraduationCap,
  Laptop,
  HeartPulse,
  UserPlus,
};

const INSURANCE_TAGS = ['Life', 'Health', 'General', 'Group Coverage'];

export default function Services({ onSelectService, onNavigateToServices }) {
  const [activeService, setActiveService] = useState(null);

  const handleEnquire = (serviceTitle) => {
    setActiveService(null);
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="scroll-mt-16 bg-[#f6faff] py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-[#0e79d1] uppercase">
            <span className="h-px w-8 bg-sky-300" />
            <span>Our Solution For</span>
            <span className="h-px w-8 bg-sky-300" />
          </div>

          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Services That <span className="text-[#0e79d1]">Grow</span> With You
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            End-to-end business solutions designed for companies in Rajkot and across Gujarat
            to help you focus on running the business.
          </p>

          {onNavigateToServices && (
            <button
              type="button"
              onClick={onNavigateToServices}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#0e79d1] transition hover:text-[#085db0]"
            >
              <span>Explore Full Services Page</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </Reveal>

        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon] || UsersRound;
            return (
              <Reveal key={service.id} delay={index * 70} className="h-full">
                <article
                  onClick={() => setActiveService(service)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveService(service);
                    }
                  }}
                  className="group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-sky-100 bg-white p-6 shadow-[0_12px_32px_-16px_rgba(14,121,209,0.16)] transition duration-200 hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_24px_48px_-16px_rgba(14,121,209,0.26)]"
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#38bdf8] to-[#085fb3] opacity-0 transition group-hover:opacity-100" />

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-100 to-blue-100 text-[#0b72c6] ring-1 ring-sky-200/70 transition group-hover:from-[#1188e6] group-hover:to-[#085db0] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-[#0b72c6]">
                        {service.category}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-slate-900">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-xs font-semibold text-[#0e79d1] transition group-hover:text-[#085db0]">
                      View details
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sky-50 text-[#0e79d1] transition group-hover:bg-[#0e79d1] group-hover:text-white">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div
            onClick={() => setActiveService(INSURANCE_BANNER)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveService(INSURANCE_BANNER);
              }
            }}
            className="group mt-5 flex cursor-pointer flex-col items-start justify-between gap-6 rounded-3xl border border-sky-200/90 bg-gradient-to-r from-[#e9f4ff] via-[#dceeff] to-[#cfe5ff] p-6 shadow-[0_16px_38px_-16px_rgba(14,121,209,0.24)] transition hover:-translate-y-0.5 hover:border-sky-300 sm:flex-row sm:items-center sm:px-8 sm:py-6"
          >
            <div className="flex items-start gap-4 sm:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#0b72c6] shadow-sm ring-1 ring-sky-200">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl font-bold text-slate-900">{INSURANCE_BANNER.title}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {INSURANCE_TAGS.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/85 px-2.5 py-0.5 text-[11px] font-semibold text-[#0b72c6]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="mt-1.5 text-sm text-slate-700">{INSURANCE_BANNER.description}</p>
              </div>
            </div>

            <span className="inline-flex shrink-0 items-center gap-2 self-end rounded-full bg-gradient-to-r from-[#1188e6] to-[#085db0] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-sky-600/30 transition group-hover:scale-[1.03] sm:self-center">
              <span>Explore Coverage</span>
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </Reveal>
      </div>

      <ServiceModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onEnquire={handleEnquire}
      />
    </section>
  );
}
