import { FileText, Shield } from 'lucide-react';
import ModalShell from './ModalShell';
import { CONTACT_INFO } from '../data/companyData';

const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    icon: Shield,
    updated: 'Effective 2026 · EPIQ Business Solutions',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'When you submit an enquiry through our website, we collect your name, phone number, email address, selected service interest, and message solely to respond to your consultation request.',
      },
      {
        heading: 'How We Use Information',
        body: 'Your contact details are used strictly by EPIQ Business Solutions advisors in Rajkot to coordinate HR, IT, safety, recruitment, or insurance consultations. We never sell or rent your data to third parties.',
      },
      {
        heading: 'Contact & Data Requests',
        body: `You may request updates or deletion of your enquiry details at any time by writing to ${CONTACT_INFO.infoEmail} or calling ${CONTACT_INFO.primaryPhone}.`,
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    icon: FileText,
    updated: 'Effective 2026 · EPIQ Business Solutions',
    sections: [
      {
        heading: 'Advisory & Service Scope',
        body: 'All HR setup, statutory compliance, IT infrastructure, workplace health & safety, recruitment, and insurance services are governed by mutually agreed service proposals and scope schedules.',
      },
      {
        heading: 'Website Content',
        body: 'Information presented on this website provides a general overview of EPIQ Business Solutions offerings in Rajkot and across Gujarat and does not constitute formal legal or underwriting advice until an engagement is confirmed.',
      },
      {
        heading: 'Governing Jurisdiction',
        body: 'Services and engagements entered with EPIQ Business Solutions are subject to applicable Indian laws and jurisdiction in Rajkot, Gujarat.',
      },
    ],
  },
};

export default function LegalModal({ type, onClose }) {
  const content = type ? LEGAL_CONTENT[type] : null;
  const Icon = (content && content.icon) || Shield;

  return (
    <ModalShell
      open={Boolean(content)}
      onClose={onClose}
      titleId="legal-modal-title"
      maxWidth="max-w-lg"
    >
      {content && (
        <div>
          <div className="border-b border-slate-100 bg-slate-50/80 px-6 py-5 sm:px-8">
            <div className="flex items-center gap-3 pr-10">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-[#0b72c6]">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 id="legal-modal-title" className="text-xl font-extrabold text-slate-900">
                  {content.title}
                </h3>
                <p className="text-xs font-medium text-slate-500">{content.updated}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4 p-6 sm:p-8">
            {content.sections.map((section) => (
              <div key={section.heading}>
                <h4 className="text-sm font-bold text-slate-900">{section.heading}</h4>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{section.body}</p>
              </div>
            ))}

            <div className="flex justify-end border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-[#0e79d1] px-6 py-2 text-sm font-semibold text-white transition hover:bg-[#085fb3]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </ModalShell>
  );
}
