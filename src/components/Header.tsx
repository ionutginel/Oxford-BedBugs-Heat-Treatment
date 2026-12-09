import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

interface HeaderProps {
  onSectionJump?: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'BedBug Heat Treatment', sectionId: 'heat-treatment', path: '/#heat-treatment' },
  { label: 'Heat vs Chemical', sectionId: 'heat-vs-chemical', path: '/#heat-vs-chemical' },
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
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single text element wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2410C]"
        >
          Oxford Thermal
        </Link>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.sectionId}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.sectionId);
              }}
              className="py-1 hover:text-slate-900 hover:underline underline-offset-4 decoration-[#C2410C] decoration-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2410C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Call us now link-to-call CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="tel:+441865509412"
            className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#C2410C] px-4 py-2 text-sm font-medium text-white hover:bg-[#9A3412] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call us now</span>
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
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
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              >
                {item.label}
              </a>
            ))}
            <a
              href="tel:+441865509412"
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#C2410C] px-4 text-sm font-semibold text-white hover:bg-[#9A3412]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call us now · 01865 509 412</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
