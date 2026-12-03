import { ArrowRight, CheckCircle2, Mail, MapPin, Monitor, ShieldCheck, Users } from 'lucide-react';
import heroTeamImg from '../assets/hero-team.jpg';
import { HERO_HIGHLIGHTS } from '../data/companyData';
import Reveal from './Reveal';

const HIGHLIGHT_ICONS = {
  Users,
  Monitor,
  ShieldCheck,
};

export default function Hero({ onOpenConsultation, onNavigateToServices }) {
  return (
    <section
      id="home"
      className="hero-sky-bg relative scroll-mt-20 overflow-hidden pb-14 pt-8 sm:pb-16 sm:pt-10 lg:pb-20 lg:pt-12"
    >
      {/* Subtle sweeping geometric arc on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-28 h-[520px] w-[520px] rounded-full bg-gradient-to-bl from-[#0e83df]/18 via-sky-300/15 to-transparent blur-2xl"
      />

      {/* Single clean curved wave into Services */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden leading-none"
      >
        <svg viewBox="0 0 1440 64" className="h-8 w-full sm:h-12" preserveAspectRatio="none">
          <path
            d="M0,24 C420,72 1020,64 1440,12 L1440,64 L0,64 Z"
            fill="#f6faff"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Crisp Editorial Copy */}
          <Reveal direction="right" className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200/90 bg-white px-4 py-1.5 text-xs font-semibold text-[#0b72c6] shadow-xs">
              <MapPin className="h-3.5 w-3.5 text-[#0e83df]" />
              <span>Trusted Business Partner in Rajkot</span>
            </div>

            <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem]">
              Complete Business
              <span className="block">Solutions</span>
              <span className="block bg-gradient-to-r from-[#0e83df] via-[#0b72c6] to-[#0284c7] bg-clip-text text-transparent">
                Under One Roof
              </span>
            </h1>

            <div className="mt-4 flex items-center gap-3">
              <span className="h-5 w-1 rounded-full bg-[#0e83df]" aria-hidden="true" />
              <p className="text-base font-bold tracking-tight text-slate-800 sm:text-lg">
                Work together. Grow together.
              </p>
            </div>

            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-slate-600 sm:text-base">
              HR setup, compliance, recruitment, IT solutions, health &amp; safety, and all types
              of insurance delivered with care for your business growth.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onNavigateToServices}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1188e6] to-[#085db0] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-600/25 transition hover:-translate-y-0.5 hover:brightness-105"
              >
                <Users className="h-4 w-4" />
                <span>Our Solutions</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3 text-sm font-semibold text-slate-800 shadow-xs transition hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50/70"
              >
                <Mail className="h-4 w-4 text-[#0e83df]" />
                <span>Contact Us</span>
              </button>
            </div>

            {/* Light, airy horizontal highlight strip */}
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-sky-200/60 pt-5">
              {HERO_HIGHLIGHTS.map((item) => {
                const Icon = HIGHLIGHT_ICONS[item.icon] || ShieldCheck;
                return (
                  <div key={item.title} className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0e79d1] shadow-xs ring-1 ring-sky-100">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-bold leading-tight text-slate-900">
                        {item.title}
                      </p>
                      <p className="text-xs font-medium text-slate-500">{item.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Right Column: Clean Sculptural Petal-Arch Photo Frame */}
          <Reveal direction="left" delay={120} className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:ml-auto lg:max-w-none">
              {/* Soft single offset backdrop matching the exact asymmetric curves */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-tl-[28px] rounded-tr-[96px] rounded-bl-[96px] rounded-br-[28px] bg-gradient-to-br from-sky-300/55 via-[#38bdf8]/35 to-[#085fb3]/30"
              />

              {/* Main photo container — asymmetric curves sit over empty glass/desk corners */}
              <div className="relative overflow-hidden rounded-tl-[28px] rounded-tr-[96px] rounded-bl-[96px] rounded-br-[28px] border-[5px] border-white bg-white shadow-[0_24px_60px_-15px_rgba(8,95,179,0.28)]">
                <img
                  src={heroTeamImg}
                  alt="EPIQ Business Solutions advisory team collaborating in a modern boardroom"
                  className="aspect-[3/2] w-full object-cover object-center"
                />
              </div>

              {/* Clean floating status pill tucked below/overlapping bottom-right corner */}
              <div className="mt-4 inline-flex items-center gap-2.5 rounded-2xl border border-sky-100 bg-white px-4 py-2.5 shadow-lg shadow-sky-900/10 sm:absolute sm:-bottom-5 sm:right-6 sm:mt-0">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-900">Single-Window Advisory</p>
                  <p className="text-[11px] font-medium text-slate-500">
                    2 Offices in Rajkot · Gujarat
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
