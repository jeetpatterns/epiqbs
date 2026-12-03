import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Handshake, MapPin, ShieldCheck, TrendingUp } from 'lucide-react';
import { WHY_EPIQ_FEATURES } from '../data/companyData';
import Reveal from './Reveal';

const FEATURE_ICONS = {
  Handshake,
  MapPin,
  ShieldCheck,
  TrendingUp,
};

const GROWTH_BARS = [
  { label: 'HR', height: '46%', tone: 'from-sky-300 to-sky-200' },
  { label: 'IT', height: '64%', tone: 'from-sky-400 to-sky-300' },
  { label: 'Safety', height: '80%', tone: 'from-[#2896ef] to-sky-400' },
  { label: 'Cover', height: '96%', tone: 'from-[#085db0] to-[#1188e6]' },
];

export default function WhyEpiq({ onOpenConsultation, onNavigateToAbout }) {
  const chartRef = useRef(null);
  const [chartVisible, setChartVisible] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    if (chartVisible) return undefined;
    const node = chartRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setChartVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [chartVisible]);

  return (
    <section
      id="about"
      className="section-soft-blue relative scroll-mt-16 overflow-hidden border-y border-sky-100/80 py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal direction="right" className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-[#0e79d1] uppercase">
                <span className="h-px w-8 bg-sky-300" />
                <span>Why EPIQ</span>
              </div>

              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                Your Partner for{' '}
                <span className="block bg-gradient-to-r from-[#0e83df] to-[#0284c7] bg-clip-text text-transparent">
                  Sustainable Growth
                </span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
                We believe great businesses are built when people, process, and protection work
                together.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1188e6] to-[#085db0] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-600/30 transition hover:-translate-y-0.5 hover:brightness-105"
                >
                  Let&apos;s Grow Together
                  <ArrowRight className="h-4 w-4" />
                </button>
                {onNavigateToAbout && (
                  <button
                    type="button"
                    onClick={onNavigateToAbout}
                    className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-5 py-3 text-sm font-semibold text-[#0b72c6] shadow-xs transition hover:border-sky-300 hover:bg-sky-50"
                  >
                    <span>About EPIQ</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            <div
              ref={chartRef}
              className="mt-6 rounded-3xl border border-white bg-white/95 p-5 shadow-[0_18px_40px_-16px_rgba(14,121,209,0.2)]"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-semibold text-slate-500">Integrated Coverage</p>
                  <p className="text-lg font-extrabold text-slate-900">100% Compliance Focus</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Growth Ready
                </span>
              </div>

              <div className="mt-5 grid h-28 grid-cols-4 items-end gap-3 px-2">
                {GROWTH_BARS.map((bar, index) => (
                  <div
                    key={bar.label}
                    className="flex h-full flex-col items-center justify-end gap-2"
                  >
                    <div className="flex h-full w-full items-end rounded-xl bg-slate-50 p-1">
                      <div
                        className={`w-full rounded-lg bg-gradient-to-t transition-all duration-700 ease-out ${bar.tone}`}
                        style={{
                          height: chartVisible ? bar.height : '8%',
                          transitionDelay: `${index * 110}ms`,
                        }}
                      />
                    </div>
                    <span className="text-[11px] font-bold text-slate-500">{bar.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="space-y-4 lg:col-span-7">
            {WHY_EPIQ_FEATURES.map((feature, index) => {
              const Icon = FEATURE_ICONS[feature.icon] || ShieldCheck;
              return (
                <Reveal key={feature.title} direction="left" delay={index * 90}>
                  <div className="group flex items-start gap-4 rounded-2xl border border-sky-100 bg-white p-5 shadow-[0_12px_32px_-16px_rgba(14,121,209,0.16)] transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-[0_18px_40px_-14px_rgba(14,121,209,0.24)] sm:items-center sm:p-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-100 to-blue-100 text-[#0b72c6] ring-1 ring-sky-200/70 transition group-hover:from-[#1188e6] group-hover:to-[#085db0] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{feature.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
