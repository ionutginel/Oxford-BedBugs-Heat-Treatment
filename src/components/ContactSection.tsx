import { CheckCircle2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { OXFORDSHIRE_AREAS } from '../data/areas';
import {
  COMPANY_ADDRESS,
  COMPANY_COORDINATES,
  COMPANY_EMAIL,
  COMPANY_PHONE,
  COMPANY_PHONE_HREF,
  CONTACT_PACKAGE_OPTIONS,
} from '../data/pricingAndFaqs';

interface ContactSectionProps {
  defaultArea?: string;
  defaultPropertySize?: string;
  defaultMessage?: string;
}

export function ContactSection({
  defaultArea = 'Oxford (OX1–OX4)',
  defaultPropertySize = CONTACT_PACKAGE_OPTIONS[1],
  defaultMessage = '',
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState(defaultArea);
  const [propertySize, setPropertySize] = useState(defaultPropertySize);
  const [message, setMessage] = useState(defaultMessage);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setArea(defaultArea);
  }, [defaultArea]);

  useEffect(() => {
    setPropertySize(defaultPropertySize);
  }, [defaultPropertySize]);

  useEffect(() => {
    if (defaultMessage) {
      setMessage(defaultMessage);
    }
  }, [defaultMessage]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setErrorMsg('Please enter a valid UK telephone number.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, area, propertySize, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not submit inquiry. Please try again.');
        return;
      }
      setSubmittedRef(data.referenceId);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch {
      setErrorMsg(`Network error submitting your request. Please call ${COMPANY_PHONE} directly.`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="border-t border-slate-200 bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#e10c0f]">Rapid Oxford Dispatch</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#012555] sm:text-4xl">
                Book an Inspection or Treatment Today
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Speak directly with our Oxfordshire Bed Bugs Control specialists to arrange a £120 inspection, Steam &amp;
                Chemical treatment, or full Heat, Steam &amp; Chemical programme. All visits use plain unmarked
                vehicles.
              </p>
            </div>

            <div className="space-y-4 border-t border-slate-200 pt-6 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-[#e10c0f] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#012555]">Oxford Direct Line</p>
                  <p className="font-mono tabular-nums text-slate-600">
                    <a href={COMPANY_PHONE_HREF} className="hover:text-[#e10c0f] transition-colors">
                      {COMPANY_PHONE}
                    </a>{' '}
                    (Mon–Sun, 07:00–21:00)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-[#e10c0f] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#012555]">Email Enquiries</p>
                  <p className="text-slate-600 break-all">
                    <a href={`mailto:${COMPANY_EMAIL}`} className="hover:text-[#e10c0f] transition-colors">
                      {COMPANY_EMAIL}
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-[#e10c0f] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#012555]">Operating Base &amp; Oxfordshire Dispatch</p>
                  <p className="text-slate-600">{COMPANY_ADDRESS}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Discreet mobile dispatch across Oxford &amp; 20 Oxfordshire towns ·{' '}
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${COMPANY_COORDINATES.lat},${COMPANY_COORDINATES.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#e10c0f] hover:underline"
                    >
                      View base on Google Maps
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 text-[#e10c0f] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#012555]">Transparent Non-VAT Pricing</p>
                  <p className="text-slate-600">
                    Prices are not subject to VAT · 3-month warranty on 1–4 bed Heat packages
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              {submittedRef ? (
                <div className="space-y-4 py-6" role="status" aria-live="polite">
                  <div className="flex items-center gap-3 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <h3 className="text-xl font-bold text-[#012555]">Booking Request Received</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600">
                    Thank you. An Oxfordshire Bed Bugs Control specialist will call or email within 30 minutes during
                    dispatch hours to confirm your appointment.
                  </p>
                  <p className="font-mono text-sm font-semibold text-[#012555] tabular-nums">
                    Reference ID: {submittedRef}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[#012555] hover:bg-slate-50 transition-colors"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Emma Richardson"
                        className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#012555] placeholder:text-slate-400 focus:border-[#e10c0f] focus:outline-none focus:ring-2 focus:ring-[#e10c0f]/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-medium text-slate-800">
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="01865 or 07..."
                        className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#012555] placeholder:text-slate-400 focus:border-[#e10c0f] focus:outline-none focus:ring-2 focus:ring-[#e10c0f]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.co.uk"
                        className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#012555] placeholder:text-slate-400 focus:border-[#e10c0f] focus:outline-none focus:ring-2 focus:ring-[#e10c0f]/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-area" className="block text-sm font-medium text-slate-800">
                        Oxford Area / Postcode
                      </label>
                      <select
                        id="contact-area"
                        name="area"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#012555] focus:border-[#e10c0f] focus:outline-none focus:ring-2 focus:ring-[#e10c0f]/20"
                      >
                        {OXFORDSHIRE_AREAS.map((a) => (
                          <option key={a.slug} value={`${a.name} (${a.postcode})`}>
                            {a.name} ({a.postcode})
                          </option>
                        ))}
                        <option value="Other Oxfordshire Village">Other Oxfordshire Village</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-size" className="block text-sm font-medium text-slate-800">
                      Inspection or Treatment Package
                    </label>
                    <select
                      id="contact-size"
                      name="propertySize"
                      value={propertySize}
                      onChange={(e) => setPropertySize(e.target.value)}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#012555] focus:border-[#e10c0f] focus:outline-none focus:ring-2 focus:ring-[#e10c0f]/20"
                    >
                      {CONTACT_PACKAGE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800">
                      Tell Us Briefly About the Situation (Optional)
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Number of affected rooms, preferred appointment day, or parking notes..."
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#012555] placeholder:text-slate-400 focus:border-[#e10c0f] focus:outline-none focus:ring-2 focus:ring-[#e10c0f]/20"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center rounded-lg bg-[#e10c0f] px-6 py-3 text-sm font-semibold text-white hover:bg-[#b80a0d] disabled:opacity-60 transition-colors whitespace-nowrap"
                    >
                      {submitting ? 'Sending Request...' : 'Request Oxford Booking'}
                    </button>
                    <p className="text-xs text-slate-500">Prices not subject to VAT · Unmarked vans</p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
