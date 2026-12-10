import { OXFORD_AREAS, getAreaBySlug } from '../data/areas.ts';
import { BLOG_POSTS, getBlogPostBySlug } from '../data/blogPosts.ts';
import { FAQ_ITEMS } from '../data/pricingAndFaqs.ts';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonical: string;
  ogType: 'website' | 'article';
  breadcrumbs: BreadcrumbItem[];
  schemas: Record<string, unknown>[];
}

export interface QuoteEstimateInput {
  bedrooms: number;
  propertyType: 'residential' | 'hmo' | 'hotel';
  severity: 'early' | 'moderate' | 'severe';
}

export interface QuoteEstimateResult {
  estimatedPriceGbp: number;
  durationHours: string;
  heatersDeployed: number;
  wirelessProbes: number;
}

export function normalizeBaseUrl(rawUrl?: string): string {
  const fallback = 'https://oxfordthermal.co.uk';
  if (!rawUrl || !rawUrl.trim()) {
    return fallback;
  }
  return rawUrl.trim().replace(/\/+$/, '');
}

export function countBlogWords(post: { title: string; excerpt: string; sections: { heading: string; paragraphs: string[] }[] }): number {
  const allText = [
    post.title,
    post.excerpt,
    ...post.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
  ].join(' ');
  return allText
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export function estimateHeatTreatmentQuote(input: QuoteEstimateInput): QuoteEstimateResult {
  const bedrooms = Math.max(1, Math.min(8, Math.round(input.bedrooms)));
  const baseMap: Record<number, number> = {
    1: 220,
    2: 450,
    3: 650,
    4: 895,
  };
  let price = bedrooms <= 4 ? baseMap[bedrooms] : 895 + (bedrooms - 4) * 180;

  if (input.propertyType === 'hmo') {
    price += 90;
  } else if (input.propertyType === 'hotel') {
    price += 140;
  }

  if (input.severity === 'moderate') {
    price += 60;
  } else if (input.severity === 'severe') {
    price += 140;
  }

  const heatersDeployed = Math.min(8, Math.max(2, bedrooms * 2));
  const wirelessProbes = Math.min(20, Math.max(6, bedrooms * 4 + 2));
  const minHours = Math.min(10, 3 + bedrooms);
  const maxHours = minHours + 1;

  return {
    estimatedPriceGbp: price,
    durationHours: `${minHours}–${maxHours} hours`,
    heatersDeployed,
    wirelessProbes,
  };
}

export function buildLocalBusinessSchema(baseUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${baseUrl}/#localbusiness`,
    name: 'Oxfordshire Bed Bugs Control',
    url: baseUrl,
    telephone: '+44-1865-509-412',
    email: 'hello@oxfordthermal.co.uk',
    priceRange: '££',
    description:
      'Specialist chemical-free bed bug heat treatment across Oxford and Oxfordshire (OX1–OX4). Single-visit 56°C eradication with a 12-week clearance guarantee.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Unit 4, Botley Road Enterprise Park',
      addressLocality: 'Oxford',
      addressRegion: 'Oxfordshire',
      postalCode: 'OX2 0AB',
      addressCountry: 'GB',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 51.752,
      longitude: -1.2577,
    },
    areaServed: OXFORD_AREAS.map((area) => ({
      '@type': 'Place',
      name: `${area.name}, Oxford (${area.postcode})`,
    })),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '07:00',
        closes: '21:00',
      },
    ],
  };
}

export function buildBreadcrumbSchema(baseUrl: string, items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  };
}

export function getRouteMeta(pathname: string, rawBaseUrl?: string): RouteSeoMeta {
  const baseUrl = normalizeBaseUrl(rawBaseUrl);
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (cleanPath === '/') {
    const breadcrumbs: BreadcrumbItem[] = [{ name: 'Home', path: '/' }];
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    };
    return {
      title: 'Bed Bug Heat Treatment Oxford | Oxfordshire Bed Bugs Control',
      description:
        'Chemical-free bed bug heat treatment in Oxford. Single-visit thermal eradication across Jericho, Summertown, Headington & Cowley with a 12-week guarantee.',
      canonical: `${baseUrl}/`,
      ogType: 'website',
      breadcrumbs,
      schemas: [buildLocalBusinessSchema(baseUrl), faqSchema, buildBreadcrumbSchema(baseUrl, breadcrumbs)],
    };
  }

  if (cleanPath === '/areas') {
    const breadcrumbs: BreadcrumbItem[] = [
      { name: 'Home', path: '/' },
      { name: 'Areas Covered', path: '/areas' },
    ];
    return {
      title: 'Areas Covered in Oxford (OX1–OX4) | Oxfordshire Bed Bugs Control',
      description:
        'Local bed bug heat treatment dispatch across Oxford micro-areas: Jericho, Summertown, Headington, Cowley, Botley, Marston, Iffley & Wolvercote.',
      canonical: `${baseUrl}/areas`,
      ogType: 'website',
      breadcrumbs,
      schemas: [buildLocalBusinessSchema(baseUrl), buildBreadcrumbSchema(baseUrl, breadcrumbs)],
    };
  }

  if (cleanPath.startsWith('/areas/')) {
    const slug = cleanPath.replace('/areas/', '');
    const area = getAreaBySlug(slug);
    if (area) {
      const breadcrumbs: BreadcrumbItem[] = [
        { name: 'Home', path: '/' },
        { name: 'Areas Covered', path: '/areas' },
        { name: area.name, path: `/areas/${area.slug}` },
      ];
      const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: area.h1,
        serviceType: 'Bed Bug Heat Treatment',
        provider: {
          '@type': 'LocalBusiness',
          name: 'Oxfordshire Bed Bugs Control',
          telephone: '+44-1865-509-412',
        },
        areaServed: {
          '@type': 'Place',
          name: `${area.name}, Oxford`,
          address: {
            '@type': 'PostalAddress',
            addressLocality: area.name,
            addressRegion: 'Oxfordshire',
            postalCode: area.postcode,
            addressCountry: 'GB',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: area.coordinates.lat,
            longitude: area.coordinates.lng,
          },
        },
        description: area.metaDescription,
      };
      return {
        title: area.metaTitle,
        description: area.metaDescription,
        canonical: `${baseUrl}/areas/${area.slug}`,
        ogType: 'website',
        breadcrumbs,
        schemas: [serviceSchema, buildBreadcrumbSchema(baseUrl, breadcrumbs)],
      };
    }
  }

  if (cleanPath === '/blog') {
    const breadcrumbs: BreadcrumbItem[] = [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ];
    return {
      title: 'Bed Bug Heat Treatment Guides | Oxfordshire Bed Bugs Control Blog',
      description:
        'Expert guides on 56°C bed bug heat treatment, chemical spray comparisons, mattress inspection, Oxford HMO compliance, and travel prevention.',
      canonical: `${baseUrl}/blog`,
      ogType: 'website',
      breadcrumbs,
      schemas: [buildLocalBusinessSchema(baseUrl), buildBreadcrumbSchema(baseUrl, breadcrumbs)],
    };
  }

  if (cleanPath.startsWith('/blog/')) {
    const slug = cleanPath.replace('/blog/', '');
    const post = getBlogPostBySlug(slug);
    if (post) {
      const breadcrumbs: BreadcrumbItem[] = [
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
        { name: post.title, path: `/blog/${post.slug}` },
      ];
      const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.metaDescription,
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        author: {
          '@type': 'Person',
          name: post.author,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Oxfordshire Bed Bugs Control',
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${baseUrl}/blog/${post.slug}`,
        },
      };
      return {
        title: post.metaTitle,
        description: post.metaDescription,
        canonical: `${baseUrl}/blog/${post.slug}`,
        ogType: 'article',
        breadcrumbs,
        schemas: [articleSchema, buildBreadcrumbSchema(baseUrl, breadcrumbs)],
      };
    }
  }

  const fallbackCrumbs: BreadcrumbItem[] = [{ name: 'Home', path: '/' }];
  return {
    title: 'Page Not Found | Oxfordshire Bed Bugs Control',
    description: 'The requested page could not be found on Oxfordshire Bed Bugs Control.',
    canonical: `${baseUrl}/`,
    ogType: 'website',
    breadcrumbs: fallbackCrumbs,
    schemas: [buildBreadcrumbSchema(baseUrl, fallbackCrumbs)],
  };
}

export function getAllCanonicalPaths(): string[] {
  return [
    '/',
    '/areas',
    ...OXFORD_AREAS.map((area) => `/areas/${area.slug}`),
    '/blog',
    ...BLOG_POSTS.map((post) => `/blog/${post.slug}`),
  ];
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function generateSitemapXml(rawBaseUrl?: string): string {
  const baseUrl = normalizeBaseUrl(rawBaseUrl);
  const today = '2026-12-09';
  const urls = getAllCanonicalPaths().map((path) => {
    const priority = path === '/' ? '1.0' : path === '/areas' || path === '/blog' ? '0.9' : '0.8';
    const changefreq = path === '/' || path === '/blog' ? 'weekly' : 'monthly';
    return `  <url>
    <loc>${escapeXml(`${baseUrl}${path}`)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
}

export function generateRobotsTxt(rawBaseUrl?: string): string {
  const baseUrl = normalizeBaseUrl(rawBaseUrl);
  return `User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;
}
