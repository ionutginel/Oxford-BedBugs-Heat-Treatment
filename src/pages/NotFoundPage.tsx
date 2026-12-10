import { ArrowLeft, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY_PHONE, COMPANY_PHONE_HREF } from '../data/pricingAndFaqs';

export function NotFoundPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 sm:py-28">
      <p className="font-mono text-sm font-semibold text-[#e10c0f]">404 · Page Not Found</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#012555] sm:text-4xl">
        We Couldn’t Find That Page
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600">
        The address may have moved or been mistyped. Return to our Oxfordshire Bed Bugs Control homepage, browse covered
        Oxford areas, or read our practical guides.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg bg-[#e10c0f] px-5 py-3 text-sm font-semibold text-white hover:bg-[#b80a0d] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Homepage</span>
        </Link>
        <Link
          to="/areas"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-[#012555] hover:bg-slate-50 transition-colors"
        >
          <MapPin className="h-4 w-4 text-[#e10c0f]" aria-hidden="true" />
          <span>Oxford Areas Covered</span>
        </Link>
        <a
          href={COMPANY_PHONE_HREF}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-[#012555] hover:bg-slate-50 transition-colors"
        >
          <Phone className="h-4 w-4 text-[#e10c0f]" aria-hidden="true" />
          <span>{COMPANY_PHONE}</span>
        </a>
      </div>
    </section>
  );
}
