import { ArrowRight, Check, MapPin, ShieldCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactSection } from '../components/ContactSection';
import { OxfordMap } from '../components/OxfordMap';
import { OXFORD_AREAS, getAreaBySlug } from '../data/areas';
import { BLOG_POSTS } from '../data/blogPosts';

export function AreaDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const area = slug ? getAreaBySlug(slug) : undefined;

  if (!area) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-slate-900">Oxford Area Not Found</h1>
        <p className="mt-3 text-slate-600">Browse all covered Oxford micro-zones below.</p>
        <Link
          to="/areas"
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white"
        >
          View All Oxford Areas
        </Link>
      </div>
    );
  }

  const nearbyAreas = area.nearbySlugs
    .map((s) => OXFORD_AREAS.find((a) => a.slug === s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const relatedGuides = BLOG_POSTS.filter((p) => p.relatedAreaSlugs.includes(area.slug)).slice(0, 3);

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
            <p className="text-sm font-medium text-[#C2410C]">
              {area.zoneLabel} · {area.responseTime} average dispatch
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{area.h1}</h1>
            <p className="text-base leading-relaxed text-slate-600">{area.heroSummary}</p>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2.5 text-sm">
              <p className="font-semibold text-slate-900">Local Dispatch Profile — {area.name}</p>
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
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9A3412] transition-colors whitespace-nowrap"
              >
                <span>Book {area.name} Heat Treatment</span>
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

        {/* Unique Local Content */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-slate-200 pt-12 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-900">Bed Bug Challenges Specific to {area.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{area.localChallenge}</p>
            <h3 className="mt-5 text-sm font-semibold text-slate-900">Landmarks & Streets Covered</h3>
            <ul className="mt-2 grid grid-cols-2 gap-2 text-sm text-slate-600">
              {area.landmarks.map((landmark) => (
                <li key={landmark} className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#C2410C] shrink-0" aria-hidden="true" />
                  <span>{landmark}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-bold text-slate-900">Our 56°C Thermal Process in {area.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{area.howWeTreat}</p>
            <ul className="mt-5 space-y-2 text-sm text-slate-700">
              {[
                'Unmarked van attendance protecting resident and landlord privacy',
                '100% egg, nymph & adult eradication in one 4–6 hour session',
                '12-week written clearance guarantee across ' + area.postcode,
              ].map((bullet) => (
                <li key={bullet} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 text-[#C2410C] shrink-0" aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Internal Linking: Nearby Oxford Micro-Zones & Related Guides */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-slate-200 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-lg font-bold text-slate-900">Nearby Oxford Areas We Also Serve</h2>
            <div className="mt-4 space-y-3">
              {nearbyAreas.map((nearby) => (
                <Link
                  key={nearby.slug}
                  to={`/areas/${nearby.slug}`}
                  className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3 text-sm hover:border-[#C2410C] transition-colors"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{nearby.name}</p>
                    <p className="text-xs text-slate-500">
                      {nearby.postcode} · {nearby.responseTime} dispatch
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#C2410C]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Recommended Guides for {area.name} Residents</h2>
              <Link to="/blog" className="text-xs font-semibold text-[#C2410C] hover:underline">
                All Blog Guides
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {relatedGuides.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="block rounded-lg border border-slate-200 p-4 hover:border-[#C2410C] transition-colors"
                >
                  <p className="text-xs text-slate-500">
                    {post.category} · {post.readTime}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">{post.title}</p>
                </Link>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="h-4 w-4 text-[#C2410C]" aria-hidden="true" />
              <span>
                Comparing options? Read our{' '}
                <Link to="/#heat-vs-chemical" className="font-medium text-[#C2410C] underline">
                  Heat vs Chemical comparison
                </Link>{' '}
                before booking.
              </span>
            </div>
          </div>
        </div>
      </div>

      <ContactSection
        defaultArea={`${area.name} (${area.postcode})`}
        defaultMessage={`Inquiry for ${area.name} (${area.postcode}) thermal bed bug treatment.`}
      />
    </div>
  );
}
