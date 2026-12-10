import { ArrowRight, MapPin } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactSection } from '../components/ContactSection';
import { OxfordMap } from '../components/OxfordMap';
import { OXFORD_AREAS, type OxfordArea } from '../data/areas';
import { SITE_IMAGES } from '../data/images';

export function AreasIndexPage() {
  const [selectedArea, setSelectedArea] = useState<OxfordArea>(OXFORD_AREAS[0]);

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
            <p className="text-sm font-medium text-[#e10c0f]">Oxfordshire Local Dispatch</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#012555] sm:text-4xl">
              Oxford Micro-Areas Covered for Bed Bug Control
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Our unmarked fleet operates daily across Oxford’s OX1, OX2, OX3, and OX4 postcode sectors delivering £120
              inspections, Steam &amp; Chemical plans, and Heat, Steam &amp; Chemical treatments. Explore each local
              page below.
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
          {OXFORD_AREAS.map((area) => (
            <article
              key={area.slug}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 hover:border-slate-300 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-[#e10c0f]" aria-hidden="true" />
                  <span>{area.zoneLabel}</span>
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
              <div className="mt-5 border-t border-slate-100 pt-4">
                <Link
                  to={`/areas/${area.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e10c0f] hover:underline underline-offset-4"
                >
                  <span>View {area.name} Local Page & Map</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ContactSection />
    </div>
  );
}
