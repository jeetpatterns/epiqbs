import { useState } from 'react';
import { CheckCircle2, Loader2, PhoneCall, Send } from 'lucide-react';
import ModalShell from './ModalShell';
import { CONTACT_INFO, SERVICE_OPTIONS } from '../data/companyData';
import { submitEnquiry } from '../utils/submitEnquiry';

export default function ConsultationModal({
  open,
  onClose,
  initialService = '',
}) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: initialService,
    message: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const activeService = form.service || initialService;

  const handleClose = () => {
    if (submitting) return;
    setForm((prev) => ({ ...prev, service: '' }));
    setError('');
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    if (!form.fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!form.phone.trim() && !form.email.trim()) {
      setError('Please provide a phone number or email address.');
      return;
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      await submitEnquiry({
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        service: activeService,
        message: form.message.trim(),
        source: 'consultation_modal',
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.message || 'Unable to send enquiry right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ModalShell
      open={open}
      onClose={handleClose}
      titleId="consultation-modal-title"
      maxWidth="max-w-lg"
    >
      <div className="bg-gradient-to-r from-[#085fb3] via-[#0e80dc] to-[#1a96f0] px-6 py-6 text-white sm:px-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-bold tracking-wider text-sky-100 uppercase">
          <PhoneCall className="h-3 w-3" />
          Quick Consultation
        </span>
        <h3 id="consultation-modal-title" className="mt-2 text-2xl font-extrabold text-white">
          Get in Touch with EPIQ
        </h3>
        <p className="mt-1 text-xs text-sky-100 sm:text-sm">
          Share your requirement or call us directly at {CONTACT_INFO.primaryPhone}.
        </p>
      </div>

      <div className="p-6 sm:p-8">
        {submitted ? (
          <div className="py-4 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-7 w-7" />
            </span>
            <h4 className="mt-4 text-xl font-extrabold text-slate-900">
              Request Submitted, {form.fullName}!
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Our Rajkot advisory team will reach out to you shortly at{' '}
              <span className="font-semibold text-slate-900">
                {form.phone || form.email}
              </span>
              .
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setForm({ fullName: '', phone: '', email: '', service: '', message: '' });
                  setSubmitted(false);
                }}
                className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                New Enquiry
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-full bg-[#0e79d1] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#085fb3]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="modal-fullName"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  id="modal-fullName"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#0e79d1] focus:bg-white focus:ring-2 focus:ring-sky-500/15"
                />
              </div>
              <div>
                <label htmlFor="modal-phone" className="block text-xs font-semibold text-slate-700">
                  Phone
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#0e79d1] focus:bg-white focus:ring-2 focus:ring-sky-500/15"
                />
              </div>
            </div>

            <div>
              <label htmlFor="modal-email" className="block text-xs font-semibold text-slate-700">
                Email
              </label>
              <input
                id="modal-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@company.com"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#0e79d1] focus:bg-white focus:ring-2 focus:ring-sky-500/15"
              />
            </div>

            <div>
              <label htmlFor="modal-service" className="block text-xs font-semibold text-slate-700">
                Service Interested In
              </label>
              <select
                id="modal-service"
                value={activeService}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0e79d1] focus:bg-white focus:ring-2 focus:ring-sky-500/15"
              >
                <option value="">Select a service</option>
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="modal-message" className="block text-xs font-semibold text-slate-700">
                Message
              </label>
              <textarea
                id="modal-message"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your team size or requirements..."
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#0e79d1] focus:bg-white focus:ring-2 focus:ring-sky-500/15"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-semibold text-rose-600">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1188e6] to-[#085db0] px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-600/25 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Submit Enquiry
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </ModalShell>
  );
}
