import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  HeartPulse,
  Laptop,
  Layers,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  UserPlus,
  UsersRound,
} from 'lucide-react';
import {
  ALL_SERVICES_LIST,
  CONTACT_INFO,
  ENGAGEMENT_MODELS,
  SERVICE_FAQS,
  SERVICE_PROCESS,
} from '../data/companyData';
import Reveal from '../components/Reveal';
import CtaBanner from '../components/CtaBanner';

const FILTER_CATEGORIES = [
  'All Services',
  'HR & People',
  'IT & Security',
  'Safety & Risk',
  'Insurance',
];

const SERVICE_ICONS = {
  UsersRound,
  ShieldCheck,
  GraduationCap,
  Laptop,
  HeartPulse,
  UserPlus,
};

export default function ServicesPage({ onNavigateHome, onEnquireService }) {
  const [activeFilter, setActiveFilter] = useState('All Services');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const visibleServices =
    activeFilter === 'All Services'
      ? ALL_SERVICES_LIST
      : ALL_SERVICES_LIST.filter((item) => item.filterGroup === activeFilter);

  return (
    <>
      {/* Services Hero Header */}
      <section className="hero-sky-bg relative overflow-hidden pb-14 pt-10 sm:pb-16 sm:pt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#0e83df]/15 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden leading-none"
        >
          <svg viewBox="0 0 1440 56" className="h-7 w-full sm:h-11" preserveAspectRatio="none">
            <path d="M0,24 C420,64 1020,56 1440,12 L1440,56 L0,56 Z" fill="#f6faff" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigateHome('home')}
              className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-1.5 text-xs font-semibold text-[#0b72c6] shadow-xs transition hover:bg-sky-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-slate-600 shadow-xs ring-1 ring-sky-100">
              <Sparkles className="h-3.5 w-3.5 text-[#0e83df]" />
              7 Integrated Business Practice Areas
            </span>
          </div>

          <div className="mt-6 max-w-3xl">
            <p className="text-xs font-bold tracking-[0.22em] text-[#0e79d1] uppercase">
              EPIQ Service Portfolio
            </p>
            <h1 className="mt-2.5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Complete Business Services{' '}
              <span className="bg-gradient-to-r from-[#0e83df] to-[#0284c7] bg-clip-text text-transparent">
                Built for Growth
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Explore our full suite of HR setup, statutory compliance, training, IT
              infrastructure, workplace safety, recruitment, and insurance advisory services—all
              delivered under one trusted roof in Rajkot and across Gujarat.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2.5" role="tablist" aria-label="Filter services">
            {FILTER_CATEGORIES.map((category) => {
              const selected = category === activeFilter;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    selected
                      ? 'bg-gradient-to-r from-[#1188e6] to-[#085db0] text-white shadow-md shadow-sky-600/25'
                      : 'border border-sky-200/80 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="bg-[#f6faff] py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {visibleServices.map((service, index) => {
              const Icon = SERVICE_ICONS[service.icon] || ShieldCheck;
              return (
                <Reveal key={service.id} delay={index * 60}>
                  <article className="overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-[0_14px_40px_-18px_rgba(14,121,209,0.18)] transition hover:border-sky-200 hover:shadow-[0_22px_52px_-18px_rgba(14,121,209,0.24)]">
                    <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:gap-8">
                      <div className="flex flex-col justify-between lg:col-span-5">
                        <div>
                          <div className="flex items-center gap-3">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1188e6] to-[#085db0] text-white shadow-md shadow-sky-600/25">
                              <Icon className="h-6 w-6" />
                            </span>
                            <div>
                              <span className="text-[11px] font-bold tracking-wider text-[#0e79d1] uppercase">
                                {service.category}
                              </span>
                              <h2 className="text-2xl font-extrabold text-slate-900">
                                {service.title}
                              </h2>
                            </div>
                          </div>

                          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                            {service.extendedSummary || service.description}
                          </p>

                          {service.idealFor && (
                            <div className="mt-5 flex flex-wrap gap-2">
                              {service.idealFor.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-xs font-semibold text-[#0b72c6]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
                          <button
                            type="button"
                            onClick={() => onEnquireService(service.title)}
                            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1188e6] to-[#085db0] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-600/25 transition hover:-translate-y-0.5 hover:brightness-105"
                          >
                            <span>Enquire Now</span>
                            <ArrowRight className="h-4 w-4" />
                          </button>
                          <a
                            href={CONTACT_INFO.primaryPhoneHref}
                            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50"
                          >
                            <PhoneCall className="h-3.5 w-3.5 text-[#0e79d1]" />
                            {CONTACT_INFO.primaryPhone}
                          </a>
                        </div>
                      </div>

                      <div className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-slate-50/80 p-5 sm:p-6 lg:col-span-7">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3.5">
                            <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                              Key Deliverables &amp; Scope
                            </p>
                            {service.outcome && (
                              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                                {service.outcome}
                              </span>
                            )}
                          </div>

                          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                            {service.details.map((detail) => (
                              <li
                                key={detail}
                                className="flex items-start gap-2.5 rounded-xl bg-white p-3.5 text-sm text-slate-700 shadow-2xs ring-1 ring-slate-100"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0e79d1]" />
                                <span className="leading-snug">{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="section-soft-blue border-y border-sky-100/80 py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-[#0e79d1] uppercase">
              <span className="h-px w-8 bg-sky-300" />
              <span>Flexible Engagement</span>
              <span className="h-px w-8 bg-sky-300" />
            </div>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Choose How You <span className="text-[#0e79d1]">Work With Us</span>
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Pick a one-time setup, monthly compliance retainer, or unified multi-service package.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model, index) => {
              const featured = model.id === 'retainer';
              return (
                <Reveal key={model.id} delay={index * 80} className="h-full">
                  <div
                    className={`flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7 ${
                      featured
                        ? 'border-2 border-[#0e83df] bg-white shadow-[0_24px_54px_-18px_rgba(14,121,209,0.28)]'
                        : 'border border-sky-100 bg-white shadow-[0_14px_36px_-18px_rgba(14,121,209,0.16)]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            featured
                              ? 'bg-[#0e83df] text-white'
                              : 'bg-sky-50 text-[#0b72c6]'
                          }`}
                        >
                          {model.badge}
                        </span>
                        <Layers className="h-5 w-5 text-sky-400" />
                      </div>
                      <h3 className="mt-4 text-xl font-extrabold text-slate-900">
                        {model.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {model.description}
                      </p>

                      <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                        {model.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-sm text-slate-700"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0e79d1]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => onEnquireService(model.title)}
                      className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${
                        featured
                          ? 'bg-gradient-to-r from-[#1188e6] to-[#085db0] text-white shadow-md shadow-sky-600/30 hover:brightness-105'
                          : 'border border-sky-200 bg-sky-50/70 text-[#0b72c6] hover:bg-sky-100'
                      }`}
                    >
                      Request Proposal
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Step Delivery Process */}
      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.22em] text-[#0e79d1] uppercase">
              Our Process
            </p>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Simple, Transparent <span className="text-[#0e79d1]">4-Step Execution</span>
            </h2>
          </Reveal>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_PROCESS.map((item, index) => (
              <Reveal key={item.step} delay={index * 70} className="h-full">
                <div className="h-full rounded-2xl border border-sky-100 bg-[#f8fbff] p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#1188e6] to-[#085db0] font-mono text-sm font-bold text-white shadow-sm">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Interactive FAQ Accordion */}
          <div className="mt-14 rounded-3xl border border-sky-100 bg-[#f6faff] p-6 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-bold tracking-[0.22em] text-[#0e79d1] uppercase">
                  Common Questions
                </p>
                <h3 className="mt-2.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  Frequently Asked Questions
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Have a specific compliance, IT, or insurance question? Reach out directly and
                  our Rajkot team will guide you.
                </p>
                <button
                  type="button"
                  onClick={() => onEnquireService('')}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1188e6] to-[#085db0] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-600/25 transition hover:brightness-105"
                >
                  Ask Our Team
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3 lg:col-span-8">
                {SERVICE_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={faq.question}
                      className="overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-2xs"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <span className="text-sm font-bold text-slate-900 sm:text-base">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#0e79d1] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-slate-100 px-5 pb-4 pt-3 text-sm leading-relaxed text-slate-600">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
