import { CheckCircle2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { OXFORD_AREAS } from '../data/areas';

interface ContactSectionProps {
  defaultArea?: string;
  defaultPropertySize?: string;
  defaultMessage?: string;
}

export function ContactSection({
  defaultArea = 'Jericho (OX2)',
  defaultPropertySize = '2 Bedroom Home or Flat (£450)',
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
      setErrorMsg('Network error submitting your request. Please call 01865 509 412 directly.');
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
              <p className="text-sm font-medium text-[#e10c0f]">Rapid Oxford Dispatch</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#012555] sm:text-4xl">
                Book a Same-Day Survey or Fixed Quote
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Speak directly with our Oxfordshire Bed Bugs Control specialists. Every visit is carried out in plain,
                unmarked vehicles with zero exterior pest-control signage.
              </p>
            </div>

            <div className="space-y-4 border-t border-slate-200 pt-6 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-[#e10c0f] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#012555]">Oxford Direct Line</p>
                  <p className="font-mono tabular-nums text-slate-600">01865 509 412 (Mon–Sun, 07:00–21:00)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-[#e10c0f] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#012555]">Email Enquiries</p>
                  <p className="text-slate-600">hello@oxfordthermal.co.uk</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-[#e10c0f] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#012555]">Oxford Operations Depot</p>
                  <p className="text-slate-600">Unit 4, Botley Road Enterprise Park, Oxford OX2 0AB</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 text-[#e10c0f] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#012555]">12-Week Written Guarantee</p>
                  <p className="text-slate-600">Full single-visit thermal clearance certificate included</p>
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
                    <h3 className="text-xl font-bold text-slate-900">Quote Request Received</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600">
                    Thank you. An Oxford thermal technician will call or email within 30 minutes during dispatch hours
                    with your fixed-price schedule.
                  </p>
                  <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                    Reference ID: {submittedRef}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors"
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
                        className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#e10c0f] focus:outline-none focus:ring-2 focus:ring-[#e10c0f]/20"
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
                        className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#e10c0f] focus:outline-none focus:ring-2 focus:ring-[#e10c0f]/20"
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
                        className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#e10c0f] focus:outline-none focus:ring-2 focus:ring-[#e10c0f]/20"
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
                        className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#e10c0f] focus:outline-none focus:ring-2 focus:ring-[#e10c0f]/20"
                      >
                        {OXFORD_AREAS.map((a) => (
                          <option key={a.slug} value={`${a.name} (${a.postcode})`}>
                            {a.name} ({a.postcode})
                          </option>
                        ))}
                        <option value="Oxford City Centre (OX1)">Oxford City Centre (OX1)</option>
                        <option value="Surrounding Oxfordshire">Surrounding Oxfordshire</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-size" className="block text-sm font-medium text-slate-800">
                      Property Size
                    </label>
                    <select
                      id="contact-size"
                      name="propertySize"
                      value={propertySize}
                      onChange={(e) => setPropertySize(e.target.value)}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#e10c0f] focus:outline-none focus:ring-2 focus:ring-[#e10c0f]/20"
                    >
                      <option value="Single Room / Studio (From £220)">Single Room / Studio (From £220)</option>
                      <option value="2 Bedroom Home or Flat (£450)">2 Bedroom Home or Flat (£450)</option>
                      <option value="3 Bedroom Family House (£650)">3 Bedroom Family House (£650)</option>
                      <option value="4+ Bed / Student HMO & Hotel (From £895)">
                        4+ Bed / Student HMO & Hotel (From £895)
                      </option>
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
                      placeholder="Number of affected bedrooms, preferred dates, or parking notes..."
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#e10c0f] focus:outline-none focus:ring-2 focus:ring-[#e10c0f]/20"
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
                      {submitting ? 'Sending Request...' : 'Request Free Oxford Quote'}
                    </button>
                    <p className="text-xs text-slate-500">Zero obligation · Unmarked vans · Same-day reply</p>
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
