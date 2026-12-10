import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { BlogVisual } from '../components/BlogVisual';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactSection } from '../components/ContactSection';
import { OXFORD_AREAS } from '../data/areas';
import { getPublishedBlogPostBySlug, getPublishedBlogPosts } from '../data/blogPosts';
import { countBlogWords } from '../utils/seo';

export function BlogArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPublishedBlogPostBySlug(slug) : undefined;

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-[#012555]">Article Not Found</h1>
        <p className="mt-3 text-slate-600">Browse all bed bug heat treatment guides on our blog.</p>
        <Link
          to="/blog"
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#e10c0f] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to All Articles
        </Link>
      </div>
    );
  }

  const wordCount = countBlogWords(post);
  const relatedAreas = post.relatedAreaSlugs
    .map((s) => OXFORD_AREAS.find((a) => a.slug === s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const otherPosts = getPublishedBlogPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  return (
    <div className="bg-white text-slate-900">
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]}
        />

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-medium text-[#e10c0f]">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{post.author}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{wordCount} words</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[#012555] sm:text-4xl">{post.title}</h1>
          <p className="text-lg leading-relaxed text-slate-600">{post.excerpt}</p>
        </header>

        <div className="mt-8">
          <BlogVisual post={post} priority />
        </div>

        <div className="mt-10 space-y-8">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-[#012555]">{section.heading}</h2>
              {section.paragraphs.map((para, i) => (
                <p key={i} className="text-base leading-[1.75] text-slate-700">
                  {para}
                </p>
              ))}
            </section>
          ))}
        </div>

        {/* Internal Linking Box */}
        <div className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-lg font-bold text-[#012555]">Oxfordshire Bed Bugs Control & Local Coverage</h2>
          <p className="mt-2 text-sm text-slate-600">
            Ready to book an inspection or multi-method treatment? Compare our{' '}
            <Link to="/#our-approach" className="font-semibold text-[#e10c0f] underline underline-offset-4">
              Steam, Chemical &amp; Heat plans
            </Link>
            , view our{' '}
            <Link to="/#prices" className="font-semibold text-[#e10c0f] underline underline-offset-4">
              fixed VAT-free Oxford prices
            </Link>
            , or check dispatch coverage in your neighbourhood:
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {relatedAreas.map((area) => (
              <Link
                key={area.slug}
                to={`/areas/${area.slug}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#012555] hover:border-[#e10c0f] transition-colors"
              >
                <MapPin className="h-3.5 w-3.5 text-[#e10c0f]" aria-hidden="true" />
                <span>
                  {area.name} ({area.postcode})
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Related Articles */}
        <div className="mt-12 border-t border-slate-200 pt-10">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-[#012555]">More Heat Treatment Guides</h2>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e10c0f] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Articles</span>
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {otherPosts.map((other) => (
              <Link
                key={other.slug}
                to={`/blog/${other.slug}`}
                className="flex flex-col justify-between rounded-xl border border-slate-200 p-4 hover:border-[#e10c0f] transition-colors"
              >
                <div>
                  <p className="text-xs text-slate-500">{other.category}</p>
                  <p className="mt-1.5 text-sm font-bold text-[#012555]">{other.title}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#e10c0f]">
                  Read guide <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </article>

      <ContactSection />
    </div>
  );
}
