import test from 'node:test';
import assert from 'node:assert/strict';
import { OXFORD_AREAS } from '../data/areas.ts';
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

test('all 8 Oxford micro-areas have unique slugs, valid coordinates, and nearby internal links', () => {
  assert.equal(OXFORD_AREAS.length, 8);
  const slugs = new Set(OXFORD_AREAS.map((a) => a.slug));
  assert.equal(slugs.size, 8);

  for (const area of OXFORD_AREAS) {
    assert.ok(area.localChallenge.length > 100);
    assert.ok(area.howWeTreat.length > 100);
    assert.ok(area.postcodesCovered.length >= 3);
    assert.ok(area.landmarks.length >= 3);
    for (const nearby of area.nearbySlugs) {
      assert.ok(slugs.has(nearby), `Invalid nearby slug ${nearby} on ${area.slug}`);
    }
  }
});

test('sitemap.xml includes all 21 canonical URLs', () => {
  const paths = getAllCanonicalPaths('2026-12-10');
  assert.equal(paths.length, 21);
  const xml = generateSitemapXml('https://oxfordshirebedbugscontrol.co.uk', '2026-12-10');
  assert.ok(xml.startsWith('<?xml version="1.0"'));
  for (const p of paths) {
    assert.ok(
      xml.includes(`<loc>https://oxfordshirebedbugscontrol.co.uk${p}</loc>`),
      `Missing ${p} in sitemap`
    );
  }
  // Verify historical date excludes future posts from sitemap
  assert.equal(getAllCanonicalPaths('2026-09-22').length, 13);
});

test('robots.txt allows Googlebot and links to sitemap.xml', () => {
  const txt = generateRobotsTxt('https://oxfordshirebedbugscontrol.co.uk');
  assert.ok(txt.includes('User-agent: Googlebot'));
  assert.ok(txt.includes('Allow: /'));
  assert.ok(txt.includes('Sitemap: https://oxfordshirebedbugscontrol.co.uk/sitemap.xml'));
});

test('getRouteMeta returns unique canonicals, <=60 char titles, www defaults, noindex 404, and service-area LocalBusiness without street address', () => {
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
      }
    | undefined;
  assert.equal(localBiz?.email, 'oxfordshirebedbugscontrol@gmail.com');
  assert.equal(localBiz?.address?.streetAddress, undefined);
  assert.equal(localBiz?.address?.postalCode, undefined);
  assert.equal(localBiz?.address?.addressLocality, 'Oxford');

  for (const area of OXFORD_AREAS) {
    assert.ok(area.metaTitle.length <= 60, `Area title too long (${area.metaTitle.length}) on ${area.slug}`);
  }
  for (const post of BLOG_POSTS) {
    assert.ok(post.metaTitle.length <= 60, `Blog title too long (${post.metaTitle.length}) on ${post.slug}`);
  }

  assert.notEqual(home.title, jericho.title);
  assert.notEqual(jericho.title, blogPost.title);
  assert.equal(jericho.canonical, 'https://www.oxfordshirebedbugscontrol.co.uk/areas/jericho');
  assert.equal(jericho.image, 'https://www.oxfordshirebedbugscontrol.co.uk/og-share.jpg');
  assert.equal(jericho.breadcrumbs.length, 3);
  assert.equal(blogPost.ogType, 'article');
  assert.ok(blogPost.schemas.some((s) => s['@type'] === 'BlogPosting'));
  assert.equal(missing.robots, 'noindex, nofollow');
});

test('estimateBedBugQuote matches exact Oxford price list across Inspection, Steam & Chemical, and Heat plans', () => {
  assert.equal(estimateBedBugQuote({ serviceTier: 'inspection', propertySize: '1-room' }).estimatedPriceGbp, 120);
  assert.equal(estimateBedBugQuote({ serviceTier: 'steam_chemical', propertySize: '1-room' }).estimatedPriceGbp, 220);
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
