import { OXFORDSHIRE_AREAS, OXFORD_AREAS, getAreaBySlug } from '../data/areas.ts';
import {
  getPublishedBlogPostBySlug,
  getPublishedBlogPosts,
  getUkTodayDateString,
} from '../data/blogPosts.ts';
import {
  BLOG_ILLUSTRATION_META,
  OG_SHARE_IMAGE_META,
  SITE_IMAGES,
  getImageAssetMeta,
} from '../data/images.ts';
import {
  COMPANY_COORDINATES,
  COMPANY_EMAIL,
  COMPANY_LOCALITY,
  COMPANY_POSTCODE,
  COMPANY_REGION,
  COMPANY_STREET_ADDRESS,
  FAQ_ITEMS,
  INSPECTION_PRICE,
  PROPERTY_PRICE_ROWS,
} from '../data/pricingAndFaqs.ts';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface RouteSeoMeta {
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  image: string;
  imageAlt: string;
  imageDescription: string;
  robots: 'index, follow' | 'noindex, nofollow';
  ogType: 'website' | 'article';
  breadcrumbs: BreadcrumbItem[];
  schemas: Record<string, unknown>[];
}

export type QuoteServiceTier = 'inspection' | 'steam_chemical' | 'heat_combo';
export type QuotePropertySize = '1-room' | '1-bed' | '2-bed' | '3-bed' | '4-bed';

export interface QuoteEstimateInput {
  serviceTier: QuoteServiceTier;
  propertySize: QuotePropertySize;
}

export interface QuoteEstimateResult {
  estimatedPriceGbp: number;
  packageLabel: string;
  visitsLabel: string;
  methodsLabel: string;
  warrantyLabel: string;
}

export function normalizeBaseUrl(rawUrl?: string): string {
  const fallback = 'https://www.oxfordshirebedbugscontrol.co.uk';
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

export function estimateBedBugQuote(input: QuoteEstimateInput): QuoteEstimateResult {
  if (input.serviceTier === 'inspection') {
    return {
      estimatedPriceGbp: INSPECTION_PRICE.priceGbp,
      packageLabel: INSPECTION_PRICE.packageLabel,
      visitsLabel: '1 diagnostic visit',
      methodsLabel: 'Full room-by-room visual & harbourage survey',
      warrantyLabel: 'Written report & clear price quote (No VAT)',
    };
  }

  const row = PROPERTY_PRICE_ROWS.find((item) => item.sizeId === input.propertySize) ?? PROPERTY_PRICE_ROWS[0];
  if (input.serviceTier === 'steam_chemical') {
    return {
      estimatedPriceGbp: row.steamChemical.priceGbp,
      packageLabel: row.steamChemical.packageLabel,
      visitsLabel: row.sizeId === '1-room' ? '1 visit' : 'Complete steam & chemical treatment',
      methodsLabel: '160°C+ dry steam + residual insecticide barrier',
      warrantyLabel: 'Prices are not subject to VAT',
    };
  }

  return {
    estimatedPriceGbp: row.heatCombo.priceGbp,
    packageLabel: row.heatCombo.packageLabel,
    visitsLabel: row.sizeId === '1-room' ? '1 visit' : 'Main treatment + follow-up visit',
    methodsLabel: '56°C whole-room heat + dry steam + residual chemical',
    warrantyLabel: row.heatCombo.warranty ? `${row.heatCombo.warranty} (No VAT)` : 'Prices are not subject to VAT',
  };
}

export function buildImageObjectSchema(
  url: string,
  alt: string,
  description: string,
  width: number,
  height: number
): Record<string, unknown> {
  return {
    '@type': 'ImageObject',
    url,
    width,
    height,
    caption: alt,
    description,
  };
}

export function buildLocalBusinessSchema(baseUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${baseUrl}/#localbusiness`,
    name: 'Oxfordshire Bed Bugs Control',
    url: baseUrl,
    image: buildImageObjectSchema(
      `${baseUrl}/og-share.jpg`,
      OG_SHARE_IMAGE_META.alt,
      OG_SHARE_IMAGE_META.description,
      OG_SHARE_IMAGE_META.width,
      OG_SHARE_IMAGE_META.height
    ),
    telephone: '+44-1865-575-112',
    email: COMPANY_EMAIL,
    priceRange: '£120–£1,650',
    description:
      'Specialist bed bug treatments in Oxford and across Oxfordshire: dry steam, targeted chemical, and 56°C convective heat protocols. Inspection from £120, prices not subject to VAT.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: COMPANY_STREET_ADDRESS,
      addressLocality: COMPANY_LOCALITY,
      addressRegion: COMPANY_REGION,
      postalCode: COMPANY_POSTCODE,
      addressCountry: 'GB',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: COMPANY_COORDINATES.lat,
      longitude: COMPANY_COORDINATES.lng,
    },
    areaServed: OXFORDSHIRE_AREAS.map((area) => ({
      '@type': 'Place',
      name: `${area.name}, Oxfordshire (${area.postcode})`,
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
  const shareImage = `${baseUrl}/og-share.jpg`;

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
      title: 'Bed Bug Control Oxford | Steam, Chemical & Heat from £220',
      description:
        'Bed bug treatments in Oxford using dry steam, chemical, and 56°C heat. Inspection £120, single-room Steam & Chemical £220, and 3-month warranty Heat packages.',
      keywords:
        'bed bug control Oxford, bed bug treatment Oxfordshire, bed bug heat treatment Oxford, steam and chemical bed bugs, bed bug inspection £120, Oxfordshire bed bug specialist',
      canonical: `${baseUrl}/`,
      image: shareImage,
      imageAlt: OG_SHARE_IMAGE_META.alt,
      imageDescription: OG_SHARE_IMAGE_META.description,
      robots: 'index, follow',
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
      title: 'Areas Covered in Oxfordshire | Oxfordshire Bed Bugs Control',
      description:
        'Steam, chemical & heat bed bug control across 20 Oxfordshire towns: Oxford, Banbury, Bicester, Abingdon, Didcot, Witney, Henley, Wantage, Thame & more.',
      keywords:
        'Oxfordshire bed bug control areas, bed bug treatment Oxford Banbury Bicester, Abingdon Didcot Witney bed bugs, Henley Wantage Thame Wallingford pest control, bed bug heat treatment Oxfordshire',
      canonical: `${baseUrl}/areas`,
      image: shareImage,
      imageAlt: SITE_IMAGES.oxfordArchitecturalAreas.alt,
      imageDescription: SITE_IMAGES.oxfordArchitecturalAreas.description,
      robots: 'index, follow',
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
      const areaImageAlt = `Oxfordshire Bed Bugs Control unmarked dispatch and treatment service in ${area.name}, Oxfordshire (${area.postcode})`;
      const areaImageDescription = `${area.name} (${area.postcode}) local bed bug dry steam, chemical, and 56°C heat treatment coverage by Oxfordshire Bed Bugs Control.`;
      const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: area.h1,
        serviceType: 'Bed Bug Steam, Chemical & Heat Treatment',
        image: buildImageObjectSchema(
          shareImage,
          areaImageAlt,
          areaImageDescription,
          OG_SHARE_IMAGE_META.width,
          OG_SHARE_IMAGE_META.height
        ),
        provider: {
          '@type': 'LocalBusiness',
          name: 'Oxfordshire Bed Bugs Control',
          telephone: '+44-1865-575-112',
        },
        areaServed: {
          '@type': 'Place',
          name: `${area.name}, Oxfordshire`,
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
      const schemas: Record<string, unknown>[] = [serviceSchema, buildBreadcrumbSchema(baseUrl, breadcrumbs)];
      if (area.localFaqs && area.localFaqs.length > 0) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: area.localFaqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        });
      }
      return {
        title: area.metaTitle,
        description: area.metaDescription,
        keywords: area.keywords.join(', '),
        canonical: `${baseUrl}/areas/${area.slug}`,
        image: shareImage,
        imageAlt: areaImageAlt,
        imageDescription: areaImageDescription,
        robots: 'index, follow',
        ogType: 'website',
        breadcrumbs,
        schemas,
      };
    }
  }

  if (cleanPath === '/blog') {
    const breadcrumbs: BreadcrumbItem[] = [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ];
    return {
      title: 'Bed Bug Control Blog | Oxfordshire Bed Bugs Control',
      description:
        'Expert Oxford guides on steam, chemical, and 56°C heat bed bug treatments, transparent pricing, mattress checks, HMO compliance, and preparation.',
      keywords:
        'bed bug control blog Oxford, bed bug heat treatment guide, bed bug spray vs heat, HMO bed bugs Oxfordshire, mattress inspection bed bugs',
      canonical: `${baseUrl}/blog`,
      image: shareImage,
      imageAlt: SITE_IMAGES.blogMattressInspection.alt,
      imageDescription: SITE_IMAGES.blogMattressInspection.description,
      robots: 'index, follow',
      ogType: 'website',
      breadcrumbs,
      schemas: [buildLocalBusinessSchema(baseUrl), buildBreadcrumbSchema(baseUrl, breadcrumbs)],
    };
  }

  if (cleanPath.startsWith('/blog/')) {
    const slug = cleanPath.replace('/blog/', '');
    const post = getPublishedBlogPostBySlug(slug);
    if (post) {
      const breadcrumbs: BreadcrumbItem[] = [
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
        { name: post.title, path: `/blog/${post.slug}` },
      ];
      const postAssetMeta = post.image ? getImageAssetMeta(post.image) : undefined;
      const variantMeta = post.illustrationVariant
        ? BLOG_ILLUSTRATION_META[post.illustrationVariant]
        : undefined;
      const postImageAlt =
        post.imageAlt ?? postAssetMeta?.alt ?? variantMeta?.alt ?? OG_SHARE_IMAGE_META.alt;
      const postImageDescription =
        post.imageDescription ??
        postAssetMeta?.description ??
        variantMeta?.description ??
        post.metaDescription;
      const schemaImage = post.image
        ? buildImageObjectSchema(
            `${baseUrl}${post.image}`,
            postImageAlt,
            postImageDescription,
            postAssetMeta?.width ?? 1200,
            postAssetMeta?.height ?? 896
          )
        : buildImageObjectSchema(
            shareImage,
            postImageAlt,
            postImageDescription,
            OG_SHARE_IMAGE_META.width,
            OG_SHARE_IMAGE_META.height
          );

      const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.metaDescription,
        image: schemaImage,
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
        keywords: `${post.category}, bed bug control Oxford, Oxfordshire bed bugs, ${post.title}`,
        canonical: `${baseUrl}/blog/${post.slug}`,
        image: shareImage,
        imageAlt: postImageAlt,
        imageDescription: postImageDescription,
        robots: 'index, follow',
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
    keywords: 'Oxfordshire Bed Bugs Control',
    canonical: `${baseUrl}/`,
    image: shareImage,
    imageAlt: OG_SHARE_IMAGE_META.alt,
    imageDescription: OG_SHARE_IMAGE_META.description,
    robots: 'noindex, nofollow',
    ogType: 'website',
    breadcrumbs: fallbackCrumbs,
    schemas: [buildBreadcrumbSchema(baseUrl, fallbackCrumbs)],
  };
}

export function getAllCanonicalPaths(referenceDate: string = getUkTodayDateString()): string[] {
  return [
    '/',
    '/areas',
    ...OXFORD_AREAS.map((area) => `/areas/${area.slug}`),
    '/blog',
    ...getPublishedBlogPosts(referenceDate).map((post) => `/blog/${post.slug}`),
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

export function generateSitemapXml(
  rawBaseUrl?: string,
  referenceDate: string = getUkTodayDateString()
): string {
  const baseUrl = normalizeBaseUrl(rawBaseUrl);
  const publishedPostsByPath = new Map(
    getPublishedBlogPosts(referenceDate).map((post) => [`/blog/${post.slug}`, post.publishedAt])
  );
  const urls = getAllCanonicalPaths(referenceDate).map((path) => {
    const priority = path === '/' ? '1.0' : path === '/areas' || path === '/blog' ? '0.9' : '0.8';
    const changefreq = path === '/' || path === '/blog' ? 'weekly' : 'monthly';
    const lastmod = publishedPostsByPath.get(path) ?? referenceDate;
    return `  <url>
    <loc>${escapeXml(`${baseUrl}${path}`)}</loc>
    <lastmod>${lastmod}</lastmod>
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
