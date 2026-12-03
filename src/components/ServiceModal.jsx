import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  HeartPulse,
  Laptop,
  ShieldCheck,
  Sparkles,
  UserPlus,
  UsersRound,
} from 'lucide-react';
import ModalShell from './ModalShell';

const ICONS = {
  UsersRound,
  ShieldCheck,
  GraduationCap,
  Laptop,
  HeartPulse,
  UserPlus,
};

export default function ServiceModal({ service, onClose, onEnquire }) {
  const Icon = (service && ICONS[service.icon]) || ShieldCheck;

  return (
    <ModalShell
      open={Boolean(service)}
      onClose={onClose}
      titleId="service-modal-title"
      maxWidth="max-w-xl"
    >
      {service && (
        <div>
          <div className="relative overflow-hidden bg-gradient-to-r from-[#085fb3] via-[#0e80dc] to-[#1a96f0] px-6 py-7 text-white sm:px-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/15 blur-2xl"
            />
            <div className="relative flex items-start gap-4 pr-10">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-xs">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-bold tracking-wider text-sky-100 uppercase">
                  <Sparkles className="h-3 w-3" />
                  {service.category || 'EPIQ Service'}
                </span>
                <h3
                  id="service-modal-title"
                  className="mt-2 text-2xl font-extrabold tracking-tight text-white"
                >
                  {service.title}
                </h3>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              {service.description}
            </p>

            {service.idealFor && service.idealFor.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                  Ideal For
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {service.idealFor.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-xs font-semibold text-[#0b72c6]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 rounded-2xl border border-slate-100 bg-slate-50/80 p-5">
              <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                What&apos;s Included
              </p>
              <ul className="mt-3 space-y-3">
                {service.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0e79d1]" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onEnquire(service.title)}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1188e6] to-[#085db0] px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-600/25 transition hover:brightness-105"
              >
                <span>Enquire About This</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </ModalShell>
  );
}
