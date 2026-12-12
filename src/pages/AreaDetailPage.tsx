import { ArrowRight, Building2, Check, Compass, Home, MapPin, ShieldCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactSection } from '../components/ContactSection';
import { OxfordMap } from '../components/OxfordMap';
import { OXFORD_AREAS, OXFORD_CITY_DISTRICTS, getAreaBySlug } from '../data/areas';
import { getPublishedBlogPosts } from '../data/blogPosts';

export function AreaDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const area = slug ? getAreaBySlug(slug) : undefined;

  if (!area) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-[#012555]">Oxfordshire Area Not Found</h1>
        <p className="mt-3 text-slate-600">Browse all covered Oxfordshire towns and Oxford areas below.</p>
        <Link
          to="/areas"
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#e10c0f] px-5 py-2.5 text-sm font-semibold text-white"
        >
          View All Oxfordshire Areas
        </Link>
      </div>
    );
  }

  const nearbyAreas = area.nearbySlugs
    .map((s) => OXFORD_AREAS.find((a) => a.slug === s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const relatedGuides = getPublishedBlogPosts()
    .filter((p) => p.relatedAreaSlugs.includes(area.slug))
    .slice(0, 3);
  const fallbackGuides = relatedGuides.length > 0 ? relatedGuides : getPublishedBlogPosts().slice(0, 3);

  return (
    <div className="bg-white text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Areas Covered', path: '/areas' },
            { name: area.name, path: `/areas/${area.slug}` },
          ]}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-medium text-[#e10c0f]">
              {area.zoneLabel} · {area.responseTime} from Botley Road
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-[#012555] sm:text-4xl">{area.h1}</h1>
            <p className="text-base leading-relaxed text-slate-600">{area.heroSummary}</p>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2.5 text-sm">
              <p className="font-semibold text-[#012555]">Local Dispatch Profile — {area.name}</p>
              <p className="text-slate-600">
                <strong className="font-medium text-slate-800">Typical Properties:</strong> {area.propertyProfile}
              </p>
              <p className="text-slate-600">
                <strong className="font-medium text-slate-800">Key Streets:</strong> {area.localStreets.join(', ')}
              </p>
              <p className="text-slate-600 font-mono text-xs">
                Postcodes served: {area.postcodesCovered.join(' · ')}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#e10c0f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#b80a0d] transition-colors whitespace-nowrap"
              >
                <span>Book {area.name} Inspection or Treatment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                to="/#prices"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                Check Oxford Prices
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <OxfordMap focusArea={area} />
          </div>
        </div>

        {/* Dedicated Local Housing, Hospitality & Villages Guide */}
        <div className="mt-14 border-t border-slate-200 pt-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#e10c0f]">Local Area Guide · {area.postcode}</p>
            <h2 className="mt-1.5 text-2xl font-bold text-[#012555]">
              {area.name} Housing, Hospitality &amp; Surrounding Villages
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-[#012555]">
                <Home className="h-4 w-4 text-[#e10c0f] shrink-0" aria-hidden="true" />
                <h3 className="text-base font-bold">{area.name} Housing &amp; Property Types</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{area.housingParagraph}</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-[#012555]">
                <Building2 className="h-4 w-4 text-[#e10c0f] shrink-0" aria-hidden="true" />
                <h3 className="text-base font-bold">Hotels, Guest Houses &amp; Short Lets</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{area.hospitalityParagraph}</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-2 text-[#012555]">
                <Compass className="h-4 w-4 text-[#e10c0f] shrink-0" aria-hidden="true" />
                <h3 className="text-base font-bold">Nearby Villages &amp; Botley Road Dispatch</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{area.villagesDispatchParagraph}</p>
            </div>
          </div>
        </div>

        {/* Treatment & Local Harbourage Profile */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-slate-200 pt-12 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-[#012555]">Bed Bug Challenges in {area.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{area.localChallenge}</p>
            {area.localChallengeExtra && (
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{area.localChallengeExtra}</p>
            )}
            <h3 className="mt-5 text-sm font-semibold text-[#012555]">Key {area.name} Landmarks &amp; Sectors</h3>
            <ul className="mt-2 grid grid-cols-1 gap-2 text-sm text-slate-600 sm:grid-cols-2">
              {area.landmarks.map((landmark) => (
                <li key={landmark} className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#e10c0f] shrink-0" aria-hidden="true" />
                  <span>{landmark}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-bold text-[#012555]">
              How We Treat {area.name} ({area.postcode}) Properties
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{area.howWeTreat}</p>
            {area.howWeTreatExtra && (
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{area.howWeTreatExtra}</p>
            )}
            <ul className="mt-5 space-y-2 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 text-[#e10c0f] shrink-0" aria-hidden="true" />
                <span>
                  {area.responseTime} dispatch from Unit 2, Botley Road Enterprise Park in plain unmarked vehicles
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 text-[#e10c0f] shrink-0" aria-hidden="true" />
                <span>
                  {area.name} fixed non-VAT rates: £120 inspection, £220+ Steam &amp; Chemical (2 visits, 14 days apart),
                  or £650+ Heat
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Local Q&A & Search Coverage */}
        {area.localFaqs && area.localFaqs.length > 0 && (
          <div className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#012555]">{area.name} Bed Bug Control FAQs</h2>
            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
              {area.localFaqs.map((faq) => (
                <div key={faq.question} className="rounded-lg border border-slate-200 bg-white p-5">
                  <h3 className="text-sm font-bold text-[#012555]">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-500">
              <strong className="font-semibold text-slate-700">Local Coverage Focus:</strong> {area.keywords.join(' · ')}
            </p>
          </div>
        )}

        {/* Oxford City Districts Hub Links (shown on /areas/oxford) */}
        {area.slug === 'oxford' && (
          <div className="mt-12 border-t border-slate-200 pt-10">
            <h2 className="text-xl font-bold text-[#012555]">Oxford City Neighbourhoods (OX1–OX4)</h2>
            <p className="mt-2 text-sm text-slate-600">
              Explore dedicated local dispatch guides for central and suburban Oxford neighbourhoods:
            </p>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {OXFORD_CITY_DISTRICTS.map((district) => (
                <Link
                  key={district.slug}
                  to={`/areas/${district.slug}`}
                  className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm hover:border-[#e10c0f] transition-colors"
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
        )}

        {/* Internal Linking: Nearby Areas & Related Guides */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-slate-200 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-lg font-bold text-[#012555]">Nearby Oxfordshire Areas</h2>
            <div className="mt-4 space-y-3">
              {nearbyAreas.map((nearby) => (
                <Link
                  key={nearby.slug}
                  to={`/areas/${nearby.slug}`}
                  className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3 text-sm hover:border-[#e10c0f] transition-colors"
                >
                  <div>
                    <p className="font-semibold text-[#012555]">{nearby.name}</p>
                    <p className="text-xs text-slate-500">
                      {nearby.postcode} · {nearby.responseTime} dispatch
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#e10c0f]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#012555]">Recommended Guides for {area.name}</h2>
              <Link to="/blog" className="text-xs font-semibold text-[#e10c0f] hover:underline">
                All Blog Guides
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {fallbackGuides.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="block rounded-lg border border-slate-200 p-4 hover:border-[#e10c0f] transition-colors"
                >
                  <p className="text-xs text-slate-500">
                    {post.category} · {post.readTime}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#012555]">{post.title}</p>
                </Link>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="h-4 w-4 text-[#e10c0f]" aria-hidden="true" />
              <span>
                Comparing options? View our{' '}
                <Link to="/#our-approach" className="font-medium text-[#e10c0f] underline">
                  Steam, Chemical &amp; Heat plans
                </Link>{' '}
                before booking.
              </span>
            </div>
          </div>
        </div>
      </div>

      <ContactSection
        defaultArea={`${area.name} (${area.postcode})`}
        defaultMessage={`Inquiry for ${area.name} (${area.postcode}) bed bug treatment.`}
      />
    </div>
  );
}
