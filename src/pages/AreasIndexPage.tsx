import { ArrowRight, MapPin } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactSection } from '../components/ContactSection';
import { OxfordMap } from '../components/OxfordMap';
import { OXFORDSHIRE_AREAS, OXFORD_CITY_DISTRICTS, type OxfordArea } from '../data/areas';
import { SITE_IMAGES } from '../data/images';

export function AreasIndexPage() {
  const [selectedArea, setSelectedArea] = useState<OxfordArea>(OXFORDSHIRE_AREAS[0]);

  return (
    <div className="bg-white text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Areas Covered', path: '/areas' },
          ]}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#e10c0f]">20 Oxfordshire Towns &amp; Postcode Sectors</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#012555] sm:text-4xl">
              Oxfordshire Areas Covered for Bed Bug Control
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Our unmarked fleet operates daily across 20 Oxfordshire towns—from Oxford, Banbury, and Bicester to
              Abingdon, Didcot, Witney, Henley-on-Thames, and Shrivenham—delivering £120 inspections, Steam &amp;
              Chemical treatments, and Heat, Steam &amp; Chemical plans with zero VAT.
            </p>
          </div>
          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <img
                src={SITE_IMAGES.oxfordArchitecturalAreas.src}
                alt={SITE_IMAGES.oxfordArchitecturalAreas.alt}
                title={SITE_IMAGES.oxfordArchitecturalAreas.description}
                aria-describedby="areas-hero-photo-desc"
                width={SITE_IMAGES.oxfordArchitecturalAreas.width}
                height={SITE_IMAGES.oxfordArchitecturalAreas.height}
                referrerPolicy="no-referrer"
                className="aspect-[16/9] w-full object-cover"
              />
              <figcaption
                id="areas-hero-photo-desc"
                className="border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs leading-relaxed text-slate-600"
              >
                {SITE_IMAGES.oxfordArchitecturalAreas.description}
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-12">
          <OxfordMap selectedSlug={selectedArea.slug} onSelectArea={setSelectedArea} />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {OXFORDSHIRE_AREAS.map((area, index) => (
            <article
              key={area.slug}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 hover:border-slate-300 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-[#e10c0f]" aria-hidden="true" />
                  <span>
                    {index + 1}. {area.zoneLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{area.responseTime} dispatch</span>
                </div>
                <h2 className="mt-2 text-xl font-bold text-[#012555]">
                  <Link to={`/areas/${area.slug}`} className="hover:text-[#e10c0f] transition-colors">
                    {area.h1}
                  </Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{area.heroSummary}</p>
                <p className="mt-3 text-xs text-slate-500">
                  Postcodes: {area.postcodesCovered.join(', ')}
                </p>
              </div>
              <div className="mt-5 border-t border-slate-100 pt-4 flex items-center justify-between gap-3">
                <Link
                  to={`/areas/${area.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e10c0f] hover:underline underline-offset-4"
                >
                  <span>View {area.name} Local Page &amp; Map</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedArea(area)}
                  className="text-xs font-medium text-slate-500 hover:text-[#012555]"
                >
                  Pin on Map
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 border-t border-slate-200 pt-10">
          <h2 className="text-2xl font-bold text-[#012555]">Oxford City Neighbourhood Guides (OX1–OX4)</h2>
          <p className="mt-2 text-sm text-slate-600">
            Dedicated street-level guides for residential neighbourhoods across central, north, east, west, and south Oxford:
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {OXFORD_CITY_DISTRICTS.map((district) => (
              <Link
                key={district.slug}
                to={`/areas/${district.slug}`}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm hover:border-[#e10c0f] hover:bg-white transition-colors"
              >
                <div>
                  <p className="font-semibold text-[#012555]">{district.name}</p>
                  <p className="text-xs text-slate-500">
                    {district.postcode} · {district.responseTime}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#e10c0f] shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      <ContactSection />
    </div>
  );
}
