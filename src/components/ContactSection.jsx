import { useState } from 'react';
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { CONTACT_INFO, SERVICE_OPTIONS } from '../data/companyData';
import { submitEnquiry } from '../utils/submitEnquiry';
import Reveal from './Reveal';

export default function ContactSection({ selectedService = '', onServiceChange }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    if (!form.fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!form.phone.trim() && !form.email.trim()) {
      setError('Please provide either a phone number or email address.');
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
        service: selectedService,
        message: form.message.trim(),
        source: 'contact_section',
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.message || 'Unable to send message right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 overflow-hidden bg-gradient-to-b from-[#f3f8ff] to-[#eaf3fe] py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal direction="right" className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-sky-100 bg-white p-7 shadow-[0_20px_50px_-20px_rgba(14,121,209,0.18)] sm:p-9">
            <div>
              <div className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-[#0e79d1] uppercase">
                <span className="h-px w-8 bg-sky-300" />
                <span>Contact Us</span>
              </div>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
                Let&apos;s Work Together
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Reach out for a consultation — we&apos;d love to help your business grow.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <a
                  href={CONTACT_INFO.primaryPhoneHref}
                  className="flex items-center gap-3 rounded-2xl border border-sky-100 bg-sky-50/60 p-4 transition hover:border-sky-300 hover:bg-sky-50"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0e79d1] shadow-xs">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-slate-500 uppercase">Call Us</p>
                    <p className="truncate text-sm font-bold text-slate-900">
                      {CONTACT_INFO.primaryPhone}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${CONTACT_INFO.directEmail}`}
                  className="flex items-center gap-3 rounded-2xl border border-sky-100 bg-sky-50/60 p-4 transition hover:border-sky-300 hover:bg-sky-50"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0e79d1] shadow-xs">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-slate-500 uppercase">Email</p>
                    <p className="truncate text-sm font-bold text-slate-900">
                      {CONTACT_INFO.directEmail}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="mt-7 space-y-3 border-t border-slate-100 pt-6">
              <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                Rajkot Office Locations
              </p>

              <div className="space-y-2.5">
                {CONTACT_INFO.offices.map((office) => (
                  <div
                    key={office.label}
                    className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 text-sm text-slate-600"
                  >
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0e79d1]" />
                    <div>
                      <p className="text-xs font-bold text-slate-800">{office.label}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {office.address}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3 pt-2 text-xs text-slate-600 sm:text-sm">
                <Phone className="h-4 w-4 shrink-0 text-[#0e79d1]" />
                <p>
                  {CONTACT_INFO.secondaryPhones}{' '}
                  <span className="mx-1 text-slate-300">|</span>{' '}
                  <a
                    href={`mailto:${CONTACT_INFO.infoEmail}`}
                    className="font-semibold text-[#0e79d1] hover:underline"
                  >
                    {CONTACT_INFO.infoEmail}
                  </a>
                </p>
              </div>
            </div>
            </div>
          </Reveal>

          <Reveal direction="left" delay={100} className="lg:col-span-6">
            <div className="h-full rounded-3xl border border-sky-100 bg-white p-7 shadow-[0_20px_50px_-20px_rgba(14,121,209,0.18)] sm:p-9">
            {submitted ? (
              <div className="flex h-full flex-col items-start justify-center py-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-2xl font-extrabold text-slate-900">
                  Thank you, {form.fullName}!
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Your enquiry{selectedService ? ` for ${selectedService}` : ''} has been
                  received. Our team in Rajkot will connect with you shortly at{' '}
                  <span className="font-semibold text-slate-900">
                    {form.phone || form.email}
                  </span>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm({ fullName: '', phone: '', email: '', message: '' });
                    if (onServiceChange) onServiceChange('');
                    setSubmitted(false);
                  }}
                  className="mt-6 rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="text-2xl font-extrabold text-slate-900">Send an Enquiry</h3>
                <p className="mt-1.5 text-sm text-slate-500">
                  Tell us what you need. We&apos;ll get back to you shortly.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#0e79d1] focus:bg-white focus:ring-2 focus:ring-sky-500/15"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-slate-700">
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91..."
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#0e79d1] focus:bg-white focus:ring-2 focus:ring-sky-500/15"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="email" className="block text-xs font-semibold text-slate-700">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#0e79d1] focus:bg-white focus:ring-2 focus:ring-sky-500/15"
                  />
                </div>

                <div className="mt-4">
                  <label htmlFor="service" className="block text-xs font-semibold text-slate-700">
                    Interested In
                  </label>
                  <select
                    id="service"
                    value={selectedService}
                    onChange={(e) => {
                      if (onServiceChange) onServiceChange(e.target.value);
                    }}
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

                <div className="mt-4">
                  <label htmlFor="message" className="block text-xs font-semibold text-slate-700">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we help?"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#0e79d1] focus:bg-white focus:ring-2 focus:ring-sky-500/15"
                  />
                </div>

                {error && (
                  <p role="alert" className="mt-3 text-xs font-semibold text-rose-600">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1188e6] to-[#085db0] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-600/25 transition hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
