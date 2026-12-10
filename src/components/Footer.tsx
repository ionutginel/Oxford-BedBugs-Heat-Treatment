import { Link, useLocation, useNavigate } from 'react-router-dom';
import { OXFORD_AREAS } from '../data/areas';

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
            <Link
              to="/"
              className="inline-block rounded-lg bg-white px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <img
                src="/assets/aistudio/logo_14b8adfc.png"
                alt="Oxfordshire Bed Bugs Control"
                referrerPolicy="no-referrer"
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-200">
              Chemical-free 56°C bed bug heat treatment across Oxford and Oxfordshire. Single-visit eradication in
              unmarked vehicles, backed by a 12-week written warranty.
            </p>
            <p className="font-mono text-xs text-slate-300 tabular-nums">
              <a href="tel:+441865509412" className="hover:text-white transition-colors">
                01865 509 412
              </a>{' '}
              · hello@oxfordthermal.co.uk
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Sections</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'BedBug Heat Treatment', id: 'heat-treatment' },
                { label: 'Heat vs Chemical', id: 'heat-vs-chemical' },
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
            <h3 className="mb-3 text-sm font-semibold text-white">Oxford Micro-Areas</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {OXFORD_AREAS.map((area) => (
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
                  All Oxford Areas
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
                  to="/blog/heat-treatment-vs-chemical-sprays-bed-bugs"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Heat vs Chemical Guide
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#1a4d8f] pt-8 text-xs text-slate-300 sm:flex-row sm:items-center">
          <p>© 2026 Oxfordshire Bed Bugs Control. Unit 4, Botley Road Enterprise Park, Oxford OX2 0AB.</p>
          <p>Serving OX1, OX2, OX3 & OX4 · Mon–Sun 07:00–21:00</p>
        </div>
      </div>
    </footer>
  );
}
