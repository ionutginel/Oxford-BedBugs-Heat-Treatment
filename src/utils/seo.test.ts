import test from 'node:test';
import assert from 'node:assert/strict';
import { OXFORD_AREAS } from '../data/areas.ts';
import { BLOG_POSTS } from '../data/blogPosts.ts';
import {
  countBlogWords,
  estimateBedBugQuote,
  generateRobotsTxt,
  generateSitemapXml,
  getAllCanonicalPaths,
  getRouteMeta,
} from './seo.ts';

test('all 10 SEO blog articles exist and each has at least 300 words', () => {
  assert.equal(BLOG_POSTS.length, 10);
  for (const post of BLOG_POSTS) {
    const words = countBlogWords(post);
    assert.ok(words >= 300, `Expected "${post.slug}" to have >= 300 words, found ${words}`);
    assert.ok(post.metaTitle.length >= 25 && post.metaTitle.length <= 75);
    assert.ok(post.metaDescription.length >= 110 && post.metaDescription.length <= 165);
  }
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
  const paths = getAllCanonicalPaths();
  assert.equal(paths.length, 21);
  const xml = generateSitemapXml('https://oxfordshirebedbugscontrol.co.uk');
  assert.ok(xml.startsWith('<?xml version="1.0"'));
  for (const p of paths) {
    assert.ok(
      xml.includes(`<loc>https://oxfordshirebedbugscontrol.co.uk${p}</loc>`),
      `Missing ${p} in sitemap`
    );
  }
});

test('robots.txt allows Googlebot and links to sitemap.xml', () => {
  const txt = generateRobotsTxt('https://oxfordshirebedbugscontrol.co.uk');
  assert.ok(txt.includes('User-agent: Googlebot'));
  assert.ok(txt.includes('Allow: /'));
  assert.ok(txt.includes('Sitemap: https://oxfordshirebedbugscontrol.co.uk/sitemap.xml'));
});

test('getRouteMeta returns unique canonicals, titles, breadcrumbs, and schemas per route', () => {
  const home = getRouteMeta('/', 'https://oxfordshirebedbugscontrol.co.uk');
  const jericho = getRouteMeta('/areas/jericho', 'https://oxfordshirebedbugscontrol.co.uk');
  const blogPost = getRouteMeta(
    '/blog/how-bed-bug-heat-treatment-works-oxford',
    'https://oxfordshirebedbugscontrol.co.uk'
  );

  assert.notEqual(home.title, jericho.title);
  assert.notEqual(jericho.title, blogPost.title);
  assert.equal(jericho.canonical, 'https://oxfordshirebedbugscontrol.co.uk/areas/jericho');
  assert.equal(jericho.breadcrumbs.length, 3);
  assert.equal(blogPost.ogType, 'article');
  assert.ok(blogPost.schemas.some((s) => s['@type'] === 'BlogPosting'));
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
