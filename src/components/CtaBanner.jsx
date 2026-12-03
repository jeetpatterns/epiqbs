import { Mail, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/companyData';
import Reveal from './Reveal';

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#0862b5] via-[#1082df] to-[#0754a0] pb-12 pt-14 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-sky-300/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/5 h-72 w-72 rounded-full bg-blue-950/35 blur-3xl"
      />

      {/* Top curved cutout flowing smoothly from Contact section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden leading-none"
      >
        <svg viewBox="0 0 1440 52" className="h-7 w-full sm:h-11" preserveAspectRatio="none">
          <path
            d="M0,34 C420,66 1020,-8 1440,26 L1440,0 L0,0 Z"
            fill="#eaf3fe"
          />
        </svg>
      </div>

      <Reveal direction="scale" className="relative mx-auto max-w-5xl px-4 pt-2 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Ready to grow with EPIQ?
        </h2>
        <p className="mt-3 text-sm text-sky-100 sm:text-base">
          Work together... Grow together. So let&apos;s start the conversation today.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={CONTACT_INFO.primaryPhoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#085fb3] shadow-lg shadow-blue-950/20 transition hover:bg-sky-50"
          >
            <Phone className="h-4 w-4" />
            {CONTACT_INFO.primaryPhone}
          </a>
          <a
            href={`mailto:${CONTACT_INFO.infoEmail}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
          >
            <Mail className="h-4 w-4" />
            {CONTACT_INFO.infoEmail}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
