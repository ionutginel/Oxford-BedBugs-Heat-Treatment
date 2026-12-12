import test from 'node:test';
import assert from 'node:assert/strict';
import { OXFORDSHIRE_AREAS, OXFORD_AREAS, OXFORD_CITY_DISTRICTS } from '../data/areas.ts';
import {
  BLOG_POSTS,
  filterPublishedBlogPosts,
  getPublishedBlogPosts,
  isBlogPostPublished,
} from '../data/blogPosts.ts';
import {
  BLOG_ILLUSTRATION_META,
  BRAND_LOGO_META,
  OG_SHARE_IMAGE_META,
  SITE_IMAGES,
  getImageAssetMeta,
} from '../data/images.ts';
import { ACCREDITATION_BADGES } from '../data/pricingAndFaqs.ts';
import {
  countBlogWords,
  estimateBedBugQuote,
  generateRobotsTxt,
  generateSitemapXml,
  getAllCanonicalPaths,
  getRouteMeta,
} from './seo.ts';

test('all 40 SEO blog articles (10 live + 30 scheduled) exist, meet SEO lengths, and have >= 300 words', () => {
  assert.equal(BLOG_POSTS.length, 40);
  const slugs = new Set<string>();
  for (const post of BLOG_POSTS) {
    assert.equal(slugs.has(post.slug), false, `Duplicate slug ${post.slug}`);
    slugs.add(post.slug);
    const words = countBlogWords(post);
    assert.ok(words >= 300, `Expected "${post.slug}" to have >= 300 words, found ${words}`);
    assert.ok(
      post.metaTitle.length >= 25 && post.metaTitle.length <= 75,
      `Invalid metaTitle length (${post.metaTitle.length}) on "${post.slug}"`
    );
    assert.ok(
      post.metaDescription.length >= 110 && post.metaDescription.length <= 165,
      `Invalid metaDescription length (${post.metaDescription.length}) on "${post.slug}"`
    );
  }
});

test('date-based scheduler publishes 1 new scheduled article per day from 2026-12-11 to 2027-01-09', () => {
  assert.equal(getPublishedBlogPosts('2026-12-10').length, 10);
  assert.equal(isBlogPostPublished({ publishedAt: '2026-12-11' }, '2026-12-10'), false);
  assert.equal(isBlogPostPublished({ publishedAt: '2026-12-11' }, '2026-12-11'), true);

  // Verify daily progression across all 30 scheduled days
  const dayOne = getPublishedBlogPosts('2026-12-11');
  assert.equal(dayOne.length, 11);
  assert.equal(dayOne[0].publishedAt, '2026-12-11');

  const dayFifteen = getPublishedBlogPosts('2026-12-25');
  assert.equal(dayFifteen.length, 25);
  assert.equal(dayFifteen[0].publishedAt, '2026-12-25');

  const dayThirty = getPublishedBlogPosts('2027-01-09');
  assert.equal(dayThirty.length, 40);
  assert.equal(dayThirty[0].publishedAt, '2027-01-09');

  // Verify synthetic date filter helper keeps ascending chronological releases strictly sorted newest-first
  const sampleSubset = filterPublishedBlogPosts(BLOG_POSTS, '2026-12-12');
  assert.equal(sampleSubset.length, 12);
  assert.equal(sampleSubset[0].publishedAt, '2026-12-12');
  assert.equal(sampleSubset[1].publishedAt, '2026-12-11');
});

test('all 20 Oxfordshire towns and 8 Oxford districts have unique SEO metadata, keywords, and nearby links', () => {
  assert.equal(OXFORDSHIRE_AREAS.length, 20);
  assert.equal(OXFORD_CITY_DISTRICTS.length, 8);
  assert.equal(OXFORD_AREAS.length, 28);

  const requiredTowns = [
    ['oxford', 'OX1–OX4'],
    ['banbury', 'OX15–OX17'],
    ['bicester', 'OX25–OX27'],
    ['abingdon', 'OX13–OX14'],
    ['didcot', 'OX11'],
    ['witney', 'OX28–OX29'],
    ['carterton', 'OX18'],
    ['henley-on-thames', 'RG9'],
    ['kidlington', 'OX5'],
    ['wantage', 'OX12'],
    ['thame', 'OX9'],
    ['wallingford', 'OX10'],
    ['faringdon', 'SN7'],
    ['chipping-norton', 'OX7'],
    ['chinnor', 'OX39'],
    ['woodstock', 'OX20'],
    ['wheatley', 'OX33'],
    ['watlington', 'OX49'],
    ['burford', 'OX18'],
    ['shrivenham', 'SN6'],
  ];

  for (const [slug, postcode] of requiredTowns) {
    const found = OXFORDSHIRE_AREAS.find((a) => a.slug === slug);
    assert.ok(found, `Missing required town slug ${slug}`);
    assert.equal(found.postcode, postcode);
    assert.ok((found.localChallengeExtra ?? '').length > 60, `Missing localChallengeExtra on ${slug}`);
    assert.ok((found.howWeTreatExtra ?? '').length > 60, `Missing howWeTreatExtra on ${slug}`);
    assert.ok((found.localFaqs ?? []).length >= 2, `Expected >=2 localFaqs on ${slug}`);
  }

  const slugs = new Set(OXFORD_AREAS.map((a) => a.slug));
  assert.equal(slugs.size, 28);
  const titles = new Set<string>();
  const descriptions = new Set<string>();

  for (const area of OXFORD_AREAS) {
    assert.ok(!titles.has(area.metaTitle), `Duplicate metaTitle on ${area.slug}`);
    assert.ok(!descriptions.has(area.metaDescription), `Duplicate metaDescription on ${area.slug}`);
    titles.add(area.metaTitle);
    descriptions.add(area.metaDescription);
    assert.ok(area.metaDescription.length >= 120 && area.metaDescription.length <= 165, `MetaDesc length on ${area.slug}`);
    assert.ok(area.keywords.length >= 5, `Expected >= 5 keywords on ${area.slug}`);
    assert.ok(area.housingParagraph.length > 150, `Expected rich housingParagraph on ${area.slug}`);
    assert.ok(area.hospitalityParagraph.length > 120, `Expected rich hospitalityParagraph on ${area.slug}`);
    assert.ok(area.villagesDispatchParagraph.length > 150, `Expected rich villagesDispatchParagraph on ${area.slug}`);
    assert.ok(
      area.villagesDispatchParagraph.includes('Botley Road'),
      `Expected Botley Road dispatch time/route on ${area.slug}`
    );
    assert.ok(area.localChallenge.length > 100);
    assert.ok(area.howWeTreat.length > 100);
    assert.ok((area.localChallengeExtra ?? '').length > 60, `Missing localChallengeExtra on ${area.slug}`);
    assert.ok((area.howWeTreatExtra ?? '').length > 60, `Missing howWeTreatExtra on ${area.slug}`);
    assert.ok((area.localFaqs ?? []).length >= 2, `Expected >= 2 localFaqs on ${area.slug}`);
    assert.ok(area.postcodesCovered.length >= 3);
    assert.ok(area.landmarks.length >= 3);
    for (const nearby of area.nearbySlugs) {
      assert.ok(slugs.has(nearby), `Invalid nearby slug ${nearby} on ${area.slug}`);
    }
  }

  const oxfordTown = OXFORDSHIRE_AREAS.find((a) => a.slug === 'oxford');
  assert.deepEqual(oxfordTown?.coordinates, { lat: 51.7528, lng: -1.2707 });

  // Measure 3-word shingle Jaccard similarity across all 28 area pages with place names & postcodes masked
  function buildMaskedTrigrams(area: (typeof OXFORD_AREAS)[number]): Set<string> {
    const raw = [
      area.heroSummary,
      area.propertyProfile,
      area.housingParagraph,
      area.hospitalityParagraph,
      area.villagesDispatchParagraph,
      area.localChallenge,
      area.localChallengeExtra ?? '',
      area.howWeTreat,
      area.howWeTreatExtra ?? '',
      ...(area.localFaqs ?? []).flatMap((f) => [f.question, f.answer]),
    ]
      .join(' ')
      .toLowerCase();
    const cleaned = raw
      .replace(/\b(ox\d+|rg\d+|sn\d+)\b/g, 'POSTCODE')
      .replace(new RegExp(area.name.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), 'AREA')
      .replace(/[^a-z0-9\s]+/g, ' ')
      .split(/\s+/)
      .filter(Boolean);
    const set = new Set<string>();
    for (let i = 0; i <= cleaned.length - 3; i++) {
      set.add(`${cleaned[i]} ${cleaned[i + 1]} ${cleaned[i + 2]}`);
    }
    return set;
  }

  const trigramSets = OXFORD_AREAS.map((area) => ({ slug: area.slug, set: buildMaskedTrigrams(area) }));
  let totalSim = 0;
  let pairCount = 0;
  let maxSim = 0;
  let maxPair = '';
  for (let i = 0; i < trigramSets.length; i++) {
    for (let j = i + 1; j < trigramSets.length; j++) {
      const a = trigramSets[i];
      const b = trigramSets[j];
      let inter = 0;
      for (const g of a.set) {
        if (b.set.has(g)) inter++;
      }
      const union = a.set.size + b.set.size - inter;
      const sim = union === 0 ? 0 : inter / union;
      totalSim += sim;
      pairCount++;
      if (sim > maxSim) {
        maxSim = sim;
        maxPair = `${a.slug}<->${b.slug}`;
      }
    }
  }
  const avgSim = totalSim / pairCount;
  assert.ok(avgSim < 0.15, `Average masked trigram similarity too high: ${(avgSim * 100).toFixed(1)}%`);
  assert.ok(maxSim < 0.25, `Max masked trigram similarity too high (${maxPair}): ${(maxSim * 100).toFixed(1)}%`);
});

test('sitemap.xml includes all 41 canonical URLs across 20 Oxfordshire towns, 8 city districts, and 10 live blog posts', () => {
  const paths = getAllCanonicalPaths('2026-12-10');
  assert.equal(paths.length, 41);
  const xml = generateSitemapXml('https://oxfordshirebedbugscontrol.co.uk', '2026-12-10');
  assert.ok(xml.startsWith('<?xml version="1.0"'));
  for (const p of paths) {
    assert.ok(
      xml.includes(`<loc>https://oxfordshirebedbugscontrol.co.uk${p}</loc>`),
      `Missing ${p} in sitemap`
    );
  }
  // Verify historical date excludes future posts from sitemap
  assert.equal(getAllCanonicalPaths('2026-09-22').length, 33);
});

test('robots.txt allows Googlebot and links to sitemap.xml', () => {
  const txt = generateRobotsTxt('https://oxfordshirebedbugscontrol.co.uk');
  assert.ok(txt.includes('User-agent: Googlebot'));
  assert.ok(txt.includes('Allow: /'));
  assert.ok(txt.includes('Sitemap: https://oxfordshirebedbugscontrol.co.uk/sitemap.xml'));
});

test('getRouteMeta returns unique canonicals, <=60 char titles, www defaults, noindex 404, and LocalBusiness address', () => {
  const home = getRouteMeta('/');
  const areasIndex = getRouteMeta('/areas');
  const blogIndex = getRouteMeta('/blog');
  const jericho = getRouteMeta('/areas/jericho');
  const blogPost = getRouteMeta('/blog/how-bed-bug-heat-treatment-works-oxford');
  const missing = getRouteMeta('/does-not-exist');

  assert.equal(home.title, 'Bed Bug Control Oxford | Steam, Chemical & Heat from £220');
  assert.ok(home.title.length <= 60);
  assert.ok(areasIndex.title.length <= 60);
  assert.ok(blogIndex.title.length <= 60);
  assert.equal(home.canonical, 'https://www.oxfordshirebedbugscontrol.co.uk/');
  assert.equal(home.image, 'https://www.oxfordshirebedbugscontrol.co.uk/og-share.jpg');
  assert.equal(home.robots, 'index, follow');

  const localBiz = home.schemas.find((s) => s['@type'] === 'LocalBusiness') as
    | {
        email?: string;
        address?: { streetAddress?: string; postalCode?: string; addressLocality?: string };
        geo?: { latitude?: number; longitude?: number };
      }
    | undefined;
  assert.equal(localBiz?.email, 'oxfordshirebedbugscontrol@gmail.com');
  assert.equal(localBiz?.address?.streetAddress, 'Unit 2, Botley Road Enterprise Park');
  assert.equal(localBiz?.address?.postalCode, 'OX2 0AB');
  assert.equal(localBiz?.address?.addressLocality, 'Oxford');
  assert.equal(localBiz?.geo?.latitude, 51.7528);
  assert.equal(localBiz?.geo?.longitude, -1.2707);

  for (const area of OXFORD_AREAS) {
    assert.ok(area.metaTitle.length <= 60, `Area title too long (${area.metaTitle.length}) on ${area.slug}`);
  }
  for (const post of BLOG_POSTS) {
    assert.ok(post.metaTitle.length <= 60, `Blog title too long (${post.metaTitle.length}) on ${post.slug}`);
  }

  assert.notEqual(home.title, jericho.title);
  assert.notEqual(jericho.title, blogPost.title);
  assert.equal(jericho.canonical, 'https://www.oxfordshirebedbugscontrol.co.uk/areas/jericho');
  assert.ok(jericho.keywords.includes('Jericho'));
  assert.equal(jericho.image, 'https://www.oxfordshirebedbugscontrol.co.uk/og-share.jpg');
  assert.equal(jericho.breadcrumbs.length, 3);
  const banbury = getRouteMeta('/areas/banbury');
  assert.ok(banbury.keywords.includes('Banbury'));
  assert.ok(banbury.schemas.some((s) => s['@type'] === 'FAQPage'));
  assert.equal(blogPost.ogType, 'article');
  assert.ok(blogPost.schemas.some((s) => s['@type'] === 'BlogPosting'));
  assert.equal(missing.robots, 'noindex, nofollow');
  assert.equal(missing.canonical, null);
});

test('estimateBedBugQuote matches exact Oxford price list across Inspection, Steam & Chemical, and Heat plans', () => {
  assert.equal(estimateBedBugQuote({ serviceTier: 'inspection', propertySize: '1-room' }).estimatedPriceGbp, 120);
  const steam1Room = estimateBedBugQuote({ serviceTier: 'steam_chemical', propertySize: '1-room' });
  assert.equal(steam1Room.estimatedPriceGbp, 220);
  assert.equal(steam1Room.visitsLabel, '2 visits (14 days apart)');
  assert.equal(estimateBedBugQuote({ serviceTier: 'heat_combo', propertySize: '1-room' }).estimatedPriceGbp, 650);
  assert.equal(estimateBedBugQuote({ serviceTier: 'steam_chemical', propertySize: '1-bed' }).estimatedPriceGbp, 420);
  assert.equal(estimateBedBugQuote({ serviceTier: 'heat_combo', propertySize: '1-bed' }).estimatedPriceGbp, 750);
  assert.equal(estimateBedBugQuote({ serviceTier: 'steam_chemical', propertySize: '2-bed' }).estimatedPriceGbp, 520);
  assert.equal(estimateBedBugQuote({ serviceTier: 'heat_combo', propertySize: '2-bed' }).estimatedPriceGbp, 1050);
  assert.equal(estimateBedBugQuote({ serviceTier: 'steam_chemical', propertySize: '3-bed' }).estimatedPriceGbp, 650);
  assert.equal(estimateBedBugQuote({ serviceTier: 'heat_combo', propertySize: '3-bed' }).estimatedPriceGbp, 1350);
  assert.equal(estimateBedBugQuote({ serviceTier: 'steam_chemical', propertySize: '4-bed' }).estimatedPriceGbp, 760);
  assert.equal(estimateBedBugQuote({ serviceTier: 'heat_combo', propertySize: '4-bed' }).estimatedPriceGbp, 1650);
});

test('every image asset, badge, illustration, and route schema has alt text and description', () => {
  const allAssets = [BRAND_LOGO_META, OG_SHARE_IMAGE_META, ...Object.values(SITE_IMAGES)];
  for (const asset of allAssets) {
    assert.ok(asset.alt.trim().length >= 20, `Missing descriptive alt on ${asset.src}`);
    assert.ok(asset.description.trim().length >= 30, `Missing description on ${asset.src}`);
    assert.ok(asset.width > 0 && asset.height > 0, `Invalid dimensions on ${asset.src}`);
  }

  for (const badge of ACCREDITATION_BADGES) {
    assert.ok(badge.alt.trim().length >= 15, `Missing alt on badge ${badge.id}`);
    assert.ok(badge.description.trim().length >= 30, `Missing description on badge ${badge.id}`);
    assert.ok(badge.width > 0 && badge.height > 0, `Invalid dimensions on badge ${badge.id}`);
  }

  for (const [variant, meta] of Object.entries(BLOG_ILLUSTRATION_META)) {
    assert.ok(meta.alt.trim().length >= 20, `Missing alt on illustration ${variant}`);
    assert.ok(meta.description.trim().length >= 30, `Missing description on illustration ${variant}`);
  }

  for (const post of BLOG_POSTS) {
    if (post.image) {
      const asset = getImageAssetMeta(post.image);
      assert.ok(asset, `Blog post "${post.slug}" references unregistered image "${post.image}"`);
    }
  }

  const homeMeta = getRouteMeta('/');
  const blogPostMeta = getRouteMeta('/blog/how-bed-bug-heat-treatment-works-oxford');
  const jerichoMeta = getRouteMeta('/areas/jericho');
  for (const meta of [homeMeta, blogPostMeta, jerichoMeta]) {
    assert.ok(meta.imageAlt.trim().length >= 20);
    assert.ok(meta.imageDescription.trim().length >= 30);
    const schemaWithImage = meta.schemas.find((s) => typeof s.image === 'object' && s.image !== null) as
      | { image?: { '@type'?: string; caption?: string; description?: string } }
      | undefined;
    assert.equal(schemaWithImage?.image?.['@type'], 'ImageObject');
    assert.ok((schemaWithImage?.image?.caption ?? '').length >= 20);
    assert.ok((schemaWithImage?.image?.description ?? '').length >= 30);
  }
});
