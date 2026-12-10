import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BlogVisual } from '../components/BlogVisual';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactSection } from '../components/ContactSection';
import { getPublishedBlogPosts, type BlogCategory } from '../data/blogPosts';
import { countBlogWords } from '../utils/seo';

const CATEGORIES: ('All' | BlogCategory)[] = [
  'All',
  'Heat Science',
  'Comparisons',
  'Preparation',
  'Landlords & Hotels',
];

export function BlogIndexPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | BlogCategory>('All');
  const publishedPosts = getPublishedBlogPosts();

  const filteredPosts =
    activeCategory === 'All'
      ? publishedPosts
      : publishedPosts.filter((post) => post.category === activeCategory);

  return (
    <div className="bg-white text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
          ]}
        />

        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#e10c0f]">Oxfordshire Bed Bugs Control Resource Centre</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#012555] sm:text-4xl">
            Bed Bug Control Blog &amp; Technical Guides
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Comprehensive, field-tested articles covering dry steam, targeted chemical treatments, 56°C convective heat,
            Oxford student HMO compliance, hotel turnaround protocols, and home preparation.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-6" role="tablist" aria-label="Filter articles by category">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#012555] text-white'
                    : 'bg-slate-100 text-[#012555] hover:bg-slate-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post, idx) => (
            <article key={post.slug} className="group flex flex-col justify-between">
              <div>
                <Link to={`/blog/${post.slug}`} className="block">
                  <BlogVisual post={post} priority={idx < 3} />
                </Link>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{countBlogWords(post)} words</span>
                </div>
                <h2 className="mt-2 text-lg font-bold text-[#012555] group-hover:text-[#e10c0f] transition-colors">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
              </div>

              <div className="mt-4 pt-2">
                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e10c0f] hover:underline underline-offset-4"
                >
                  <span>Read Article</span>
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
