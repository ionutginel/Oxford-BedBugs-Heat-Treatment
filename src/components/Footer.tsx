import { Link, useLocation, useNavigate } from 'react-router-dom';
import { OXFORDSHIRE_AREAS } from '../data/areas';
import { BRAND_LOGO_META } from '../data/images';
import { COMPANY_ADDRESS, COMPANY_EMAIL, COMPANY_PHONE, COMPANY_PHONE_HREF } from '../data/pricingAndFaqs';
import { AccreditationBadges } from './AccreditationBadges';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  function jumpTo(sectionId: string) {
    if (location.pathname === '/') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate(`/#${sectionId}`);
    }
  }

  return (
    <footer className="border-t border-[#1a4d8f] bg-[#012555] text-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="space-y-3">
            <div>
              <Link
                to="/"
                className="inline-block rounded-lg bg-white px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <img
                  src={BRAND_LOGO_META.src}
                  alt={BRAND_LOGO_META.alt}
                  title={BRAND_LOGO_META.description}
                  aria-describedby="footer-logo-description"
                  width={BRAND_LOGO_META.width}
                  height={BRAND_LOGO_META.height}
                  referrerPolicy="no-referrer"
                  className="h-11 w-auto object-contain"
                />
              </Link>
              <span id="footer-logo-description" className="sr-only">
                {BRAND_LOGO_META.description}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-200">
              Specialist steam, chemical, and 56°C heat bed bug treatments across Oxford and Oxfordshire. Discreet
              unmarked vehicles and transparent fixed prices not subject to VAT.
            </p>
            <div className="space-y-1 font-mono text-xs text-slate-300 tabular-nums">
              <p>
                <a href={COMPANY_PHONE_HREF} className="hover:text-white transition-colors">
                  {COMPANY_PHONE}
                </a>
              </p>
              <p>
                <a href={`mailto:${COMPANY_EMAIL}`} className="break-all hover:text-white transition-colors">
                  {COMPANY_EMAIL}
                </a>
              </p>
              <p className="font-sans text-slate-300 pt-1">{COMPANY_ADDRESS}</p>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Sections</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Steam, Chemical & Heat', id: 'treatments' },
                { label: 'Treatment Plans', id: 'our-approach' },
                { label: 'Prices & Estimator', id: 'prices' },
                { label: 'FAQs', id: 'faqs' },
                { label: 'Contact & Booking', id: 'contact' },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      jumpTo(item.id);
                    }}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Areas Covered</h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs sm:text-sm">
              {OXFORDSHIRE_AREAS.map((area) => (
                <li key={area.slug}>
                  <Link to={`/areas/${area.slug}`} className="text-slate-300 hover:text-white transition-colors">
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/areas" className="text-slate-300 hover:text-white transition-colors">
                  All 20 Oxfordshire Areas
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-slate-300 hover:text-white transition-colors">
                  All Blog Guides
                </Link>
              </li>
              <li>
                <Link
                  to="/blog/prepare-your-home-for-bed-bug-heat-treatment"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Home Preparation Guide
                </Link>
              </li>
              <li>
                <Link
                  to="/blog/bed-bug-heat-treatment-cost-oxford-guide"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  2026 Oxford Price Guide
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <AccreditationBadges variant="footer" />

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#1a4d8f] pt-8 text-xs text-slate-300 sm:flex-row sm:items-center">
          <p>© 2026 Oxfordshire Bed Bugs Control · {COMPANY_ADDRESS}</p>
          <p>Serving all 20 Oxfordshire towns · Prices not subject to VAT</p>
        </div>
      </div>
    </footer>
  );
}
