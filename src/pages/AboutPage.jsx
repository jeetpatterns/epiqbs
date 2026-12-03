import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
  User,
  UsersRound,
} from 'lucide-react';
import heroTeamImg from '../assets/hero-team.jpg';
import {
  ABOUT_HIGHLIGHTS,
  CONTACT_INFO,
  CORE_VALUES,
  INDUSTRIES_SERVED,
  MISSION_VISION,
  WHY_EPIQ_FEATURES,
} from '../data/companyData';
import Reveal from '../components/Reveal';
import CtaBanner from '../components/CtaBanner';

const VALUE_ICONS = {
  ShieldCheck,
  UsersRound,
  MapPin,
  Target,
};

export default function AboutPage({
  onNavigateHome,
  onNavigateServices,
  onOpenConsultation,
}) {
  return (
    <>
      {/* About Hero Header */}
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
              <MapPin className="h-3.5 w-3.5 text-[#0e83df]" />
              Rajkot · Gujarat Advisory Partner
            </span>
          </div>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <Reveal direction="right" className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.22em] text-[#0e79d1] uppercase">
                About EPIQ Business Solutions
              </p>
              <h1 className="mt-2.5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
                Built on Trust.{' '}
                <span className="block bg-gradient-to-r from-[#0e83df] to-[#0284c7] bg-clip-text text-transparent">
                  Driven by Your Growth.
                </span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Guided by our motto <strong>&ldquo;Work together... Grow together,&rdquo;</strong>{' '}
                EPIQ Business Solutions brings HR department setup, statutory compliance,
                recruitment, IT solutions, workplace health &amp; safety, and complete insurance
                guidance into one coordinated partnership.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1188e6] to-[#085db0] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-600/25 transition hover:-translate-y-0.5 hover:brightness-105"
                >
                  <span>Schedule a Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onNavigateServices}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-xs transition hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4 text-[#0e83df]" />
                </button>
              </div>
            </Reveal>

            <Reveal direction="left" delay={100} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border-4 border-white bg-white shadow-[0_24px_60px_-16px_rgba(11,96,178,0.28)]">
                <img
                  src={heroTeamImg}
                  alt="EPIQ Business Solutions leadership and advisory team"
                  className="aspect-[3/2] w-full object-cover object-center"
                />
              </div>
            </Reveal>
          </div>

          {/* 4 Snapshot Highlights */}
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {ABOUT_HIGHLIGHTS.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 60}>
                <div className="rounded-2xl border border-white bg-white/95 p-5 shadow-[0_12px_28px_-14px_rgba(14,121,209,0.18)]">
                  <p className="text-3xl font-extrabold text-[#0e79d1]">{stat.value}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-600 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision + Core Values */}
      <section className="bg-[#f6faff] py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {MISSION_VISION.map((item, index) => {
              const Icon = item.id === 'mission' ? Target : Compass;
              return (
                <Reveal key={item.id} delay={index * 80} className="h-full">
                  <div className="flex h-full flex-col justify-between rounded-3xl border border-sky-100 bg-white p-7 shadow-[0_16px_40px_-18px_rgba(14,121,209,0.16)] sm:p-8">
                    <div>
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1188e6] to-[#085db0] text-white shadow-md shadow-sky-600/25">
                        <Icon className="h-6 w-6" />
                      </span>
                      <h2 className="mt-5 text-2xl font-extrabold text-slate-900">
                        {item.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mx-auto mt-14 max-w-2xl text-center">
            <div className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-[#0e79d1] uppercase">
              <span className="h-px w-8 bg-sky-300" />
              <span>What Guides Us</span>
              <span className="h-px w-8 bg-sky-300" />
            </div>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Our Core <span className="text-[#0e79d1]">Values</span>
            </h2>
          </Reveal>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((value, index) => {
              const Icon = VALUE_ICONS[value.icon] || ShieldCheck;
              return (
                <Reveal key={value.title} delay={index * 70} className="h-full">
                  <div className="h-full rounded-2xl border border-sky-100 bg-white p-6 shadow-[0_12px_30px_-16px_rgba(14,121,209,0.16)]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-[#0e79d1] ring-1 ring-sky-100">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-slate-900">{value.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose EPIQ & Industries Served */}
      <section className="section-soft-blue border-y border-sky-100/80 py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <Reveal direction="right" className="lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.22em] text-[#0e79d1] uppercase">
                Industries &amp; Advantage
              </p>
              <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Why Companies Partner With <span className="text-[#0e79d1]">EPIQ</span>
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Instead of coordinating four different agencies for HR compliance, hiring, IT
                maintenance, safety, and insurance, EPIQ gives you one accountable team.
              </p>

              <div className="mt-6 rounded-3xl border border-white bg-white/95 p-6 shadow-[0_14px_36px_-16px_rgba(14,121,209,0.18)]">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#0e79d1] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Sectors We Support</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {INDUSTRIES_SERVED.map((industry) => (
                    <span
                      key={industry}
                      className="rounded-full border border-sky-100 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-slate-700"
                    >
                      {industry}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {WHY_EPIQ_FEATURES.map((feature, index) => (
                <Reveal key={feature.title} direction="left" delay={index * 70} className="h-full">
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-sky-100 bg-white p-6 shadow-[0_12px_30px_-16px_rgba(14,121,209,0.16)]">
                    <div>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-[#0e79d1]">
                        <CheckCircle2 className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 text-lg font-bold text-slate-900">{feature.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Rajkot Offices & Direct Leadership Contact */}
      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.22em] text-[#0e79d1] uppercase">
                Visit or Reach Us
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Two Offices in <span className="text-[#0e79d1]">Rajkot</span>
              </h2>
            </div>

            <div className="inline-flex items-center gap-3 rounded-2xl border border-sky-100 bg-sky-50/70 px-4 py-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0e79d1] shadow-2xs">
                <User className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-500">Primary Contact</p>
                <p className="text-sm font-bold text-slate-900">{CONTACT_INFO.contactPerson}</p>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {CONTACT_INFO.offices.map((office, index) => (
              <Reveal key={office.label} delay={index * 80}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-sky-100 bg-[#f8fbff] p-6 sm:p-7">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#0e79d1] shadow-2xs ring-1 ring-sky-100">
                        <Building2 className="h-5 w-5" />
                      </span>
                      <h3 className="text-lg font-bold text-slate-900">{office.label}</h3>
                    </div>
                    <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                      <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#0e79d1]" />
                      <span>{office.address}</span>
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3 border-t border-sky-100 pt-4">
                    <a
                      href={CONTACT_INFO.primaryPhoneHref}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0e79d1] hover:underline sm:text-sm"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {CONTACT_INFO.primaryPhone}
                    </a>
                    <span className="text-slate-300">|</span>
                    <a
                      href={`mailto:${CONTACT_INFO.infoEmail}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0e79d1] hover:underline sm:text-sm"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      {CONTACT_INFO.infoEmail}
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
