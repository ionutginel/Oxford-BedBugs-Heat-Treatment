import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BRAND_LOGO_META } from '../data/images';
import { COMPANY_PHONE, COMPANY_PHONE_HREF } from '../data/pricingAndFaqs';

interface HeaderProps {
  onSectionJump?: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Bed Bugs Treatments', sectionId: 'treatments', path: '/#treatments' },
  { label: 'Treatment Plans', sectionId: 'our-approach', path: '/#our-approach' },
  { label: 'Prices', sectionId: 'prices', path: '/#prices' },
  { label: 'Areas Covered', sectionId: 'areas-covered', path: '/#areas-covered' },
  { label: 'FAQs', sectionId: 'faqs', path: '/#faqs' },
  { label: 'Blog', sectionId: 'blog', path: '/#blog' },
  { label: 'Contact', sectionId: 'contact', path: '/#contact' },
];

export function Header({ onSectionJump }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  function handleNavClick(sectionId: string) {
    setMobileOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (onSectionJump) {
        onSectionJump(sectionId);
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        {/* Zone 1: Brand logo */}
        <div className="shrink-0">
          <Link
            to="/"
            onClick={() => {
              setMobileOpen(false);
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e10c0f]"
          >
            <img
              src={BRAND_LOGO_META.src}
              alt={BRAND_LOGO_META.alt}
              title={BRAND_LOGO_META.description}
              aria-describedby="header-logo-description"
              width={BRAND_LOGO_META.width}
              height={BRAND_LOGO_META.height}
              referrerPolicy="no-referrer"
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </Link>
          <span id="header-logo-description" className="sr-only">
            {BRAND_LOGO_META.description}
          </span>
        </div>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] xl:text-sm font-medium text-[#012555]/85"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.sectionId}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.sectionId);
              }}
              className="py-1 hover:text-[#012555] hover:underline underline-offset-4 decoration-[#e10c0f] decoration-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e10c0f]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Call us now link-to-call CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={COMPANY_PHONE_HREF}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#e10c0f] px-4 py-2 text-sm font-medium text-white hover:bg-[#b80a0d] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e10c0f]"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call us now</span>
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#012555] hover:bg-slate-50 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e10c0f]"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.sectionId}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.sectionId);
                }}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#012555] hover:bg-slate-50"
              >
                {item.label}
              </a>
            ))}
            <a
              href={COMPANY_PHONE_HREF}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#e10c0f] px-4 text-sm font-semibold text-white hover:bg-[#b80a0d]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call us now · {COMPANY_PHONE}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
