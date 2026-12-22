import { useState } from 'react';
import { ArrowRight, PenLine, RotateCcw, Search, X } from 'lucide-react';
import {
  BLOG_CATEGORIES,
  BlogCategory,
  BlogPost,
  BrandDetails,
  formatBlogDate,
} from '../data/blogData';
import { StudioImage } from './StudioImage';

interface BlogListViewProps {
  posts: BlogPost[];
  brandDetails: BrandDetails;
  onOpenArticle: (slug: string) => void;
  onOpenAdmin: () => void;
  onExploreShop: () => void;
  onExplorePatterns: () => void;
}

export function BlogListView({
  posts,
  brandDetails,
  onOpenArticle,
  onOpenAdmin,
  onExploreShop,
  onExplorePatterns,
}: BlogListViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<BlogCategory | 'All'>('All');

  const published = [...posts]
    .filter((p) => p.status === 'published')
    .sort((a, b) => a.order - b.order);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = published.filter((post) => {
    const matchCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchQuery =
      !normalizedQuery ||
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.excerpt.toLowerCase().includes(normalizedQuery) ||
      post.category.toLowerCase().includes(normalizedQuery) ||
      post.keywords.some((k) => k.toLowerCase().includes(normalizedQuery));
    return matchCategory && matchQuery;
  });

  // Always feature the brand story first when unfiltered or when present at index 0
  const brandStory =
    activeCategory === 'All' && !normalizedQuery
      ? filtered.find((p) => p.isBrandStory) ?? filtered[0] ?? null
      : filtered[0] ?? null;

  const remainingPosts = brandStory
    ? filtered.filter((p) => p.id !== brandStory.id)
    : filtered;

  const draftCount = posts.filter((p) => p.status === 'draft').length;

  const resetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
  };

  return (
    <main className="flex-1 bg-light-surface">
      {/* Cozy Crochet Blog Masthead */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-label-sm uppercase text-light-primary block mb-2.5">
                Crochet Blog · Stories, Guides &amp; Ideas
              </span>
              <h1 className="font-display text-display-md-mobile md:text-display-lg text-ink text-balance">
                Slow stitches, honest yarn notes, and cozy reads.
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant mt-4 text-pretty">
                Start with the story behind our handmade creations, then explore beginner guides,
                weekend projects, fiber tips, and thoughtful gift ideas.
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center justify-center gap-2 bg-light-surface-container-lowest text-ink border border-light-outline-variant px-4 py-2.5 font-label text-label-lg hover:bg-butter transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <PenLine className="w-4 h-4" aria-hidden="true" />
                <span>
                  Manage Blog{draftCount > 0 ? ` (${draftCount} draft)` : ''}
                </span>
              </button>
              <span className="text-label-sm uppercase text-light-on-surface-variant tabular-nums">
                Showing {filtered.length} of {published.length} published articles
              </span>
            </div>
          </div>

          {/* Search & Category Filter Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pt-6 border-t border-light-outline-variant/25">
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter articles by category"
            >
              {(['All', ...BLOG_CATEGORIES] as const).map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`inline-flex items-center rounded-full border px-4 py-1.5 font-label text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-ink text-light-surface border-ink'
                        : 'bg-light-surface-container-lowest text-ink border-light-outline-variant hover:bg-butter'
                    }`}
                  >
                    {cat === 'All' ? 'All Articles' : cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search blog articles..."
                aria-label="Search crochet blog articles"
                className="w-full h-10 pl-10 pr-9 bg-light-surface-container-lowest border border-light-outline-variant text-ink font-body text-body-sm placeholder:text-light-outline"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear blog search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink hover:text-light-primary cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 flex flex-col gap-12">
        {filtered.length === 0 ? (
          <div className="border border-light-outline-variant bg-light-surface-container-low p-12 text-center flex flex-col items-center gap-4">
            <h2 className="font-headline text-headline-md text-ink">
              No articles match your search
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Clear your search text or switch back to all categories to browse every story and
              crochet guide.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary border border-light-outline-variant px-5 py-2.5 font-label text-label-lg hover:bg-ink transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Show All Articles</span>
            </button>
          </div>
        ) : (
          <>
            {/* Featured First Article (Brand Story) */}
            {brandStory && (
              <article className="border border-light-outline-variant bg-light-surface-container-lowest grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <button
                  type="button"
                  onClick={() => onOpenArticle(brandStory.slug)}
                  className={`lg:col-span-7 border-b lg:border-b-0 lg:border-r border-light-outline-variant overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[420px] block cursor-pointer group ${brandStory.bgClass}`}
                  aria-label={`Read featured article: ${brandStory.title}`}
                >
                  <StudioImage
                    src={brandStory.featuredImage}
                    alt={brandStory.imageAlt}
                    loading="eager"
                    fallbackBgClass={brandStory.bgClass}
                    fallbackLabel={brandStory.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>

                <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between gap-8 bg-butter/45">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-2 text-label-sm text-light-primary uppercase">
                      <span>{brandStory.isBrandStory ? 'Featured Story' : brandStory.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{brandStory.readingTime}</span>
                    </div>

                    <h2 className="font-display text-headline-lg text-ink text-balance">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(brandStory.slug)}
                        className="text-left hover:text-light-primary transition-colors cursor-pointer"
                      >
                        {brandStory.title}
                      </button>
                    </h2>

                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty leading-relaxed">
                      {brandStory.isBrandStory && brandDetails.tagline
                        ? `${brandStory.excerpt}`
                        : brandStory.excerpt}
                    </p>

                    {brandStory.isBrandStory &&
                      (brandDetails.studioDisplayName ||
                        brandDetails.locationNote ||
                        brandDetails.foundedNote) && (
                        <p className="text-label-sm text-ink pt-2 border-t border-light-outline-variant/25">
                          {[
                            brandDetails.studioDisplayName,
                            brandDetails.locationNote,
                            brandDetails.foundedNote,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                  </div>

                  <div className="pt-5 border-t border-light-outline-variant/30 flex flex-wrap items-center justify-between gap-4">
                    <div className="text-body-sm text-light-on-surface-variant flex flex-wrap items-center gap-2">
                      <span className="font-medium text-ink">{brandStory.author}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={brandStory.publishedDate} className="tabular-nums">
                        {formatBlogDate(brandStory.publishedDate)}
                      </time>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenArticle(brandStory.slug)}
                      className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary border border-light-outline-variant px-5 py-2.5 font-label text-label-lg hover:bg-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            )}

            {/* Remaining Articles Grid (Ordered 2–5+) */}
            {remainingPosts.length > 0 && (
              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-light-outline-variant pb-4">
                  <h2 className="font-headline text-headline-md text-ink">
                    {activeCategory === 'All' && !normalizedQuery
                      ? 'More from the Journal'
                      : `Articles in ${activeCategory === 'All' ? 'Search Results' : activeCategory}`}
                  </h2>
                  <span className="text-label-sm uppercase text-light-on-surface-variant tabular-nums">
                    {remainingPosts.length}{' '}
                    {remainingPosts.length === 1 ? 'Article' : 'Articles'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                  {remainingPosts.map((post) => (
                    <article
                      key={post.id}
                      className="bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between h-full transition-transform duration-150 hover:-translate-y-0.5"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => onOpenArticle(post.slug)}
                          className={`aspect-[4/3] w-full border-b border-light-outline-variant overflow-hidden block cursor-pointer group ${post.bgClass}`}
                          aria-label={`Read article: ${post.title}`}
                        >
                          <StudioImage
                            src={post.featuredImage}
                            alt={post.imageAlt}
                            loading="lazy"
                            fallbackBgClass={post.bgClass}
                            fallbackLabel={post.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </button>

                        <div className="p-6 sm:p-8 flex flex-col gap-3">
                          <div className="flex flex-wrap items-center gap-2 text-label-sm text-light-primary uppercase">
                            <span>{post.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{post.readingTime}</span>
                          </div>

                          <h3 className="font-headline text-headline-md text-ink text-balance">
                            <button
                              type="button"
                              onClick={() => onOpenArticle(post.slug)}
                              className="text-left hover:text-light-primary transition-colors cursor-pointer"
                            >
                              {post.title}
                            </button>
                          </h3>

                          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                            {post.excerpt}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 sm:px-8 py-4 border-t border-light-outline-variant/30 bg-light-surface-container-low/60 flex flex-wrap items-center justify-between gap-3">
                        <div className="text-body-sm text-light-on-surface-variant flex items-center gap-2">
                          <span className="text-ink font-medium">{post.author}</span>
                          <span aria-hidden="true">·</span>
                          <time dateTime={post.publishedDate} className="tabular-nums">
                            {formatBlogDate(post.publishedDate)}
                          </time>
                        </div>

                        <button
                          type="button"
                          onClick={() => onOpenArticle(post.slug)}
                          className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Read Article</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Cozy Bottom Invitation Strip */}
        <div className="border border-light-outline-variant bg-sage/35 p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-label-sm uppercase text-ink block mb-1.5">
              Continue Exploring
            </span>
            <h2 className="font-headline text-headline-md text-ink">
              From gentle stories to finished stitches.
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-2">
              Browse small-batch handmade pieces or jump into step-by-step stitch charts and care
              guides.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={onExploreShop}
              className="bg-light-primary text-light-on-primary border border-light-outline-variant px-5 py-2.5 font-label text-label-lg hover:bg-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Browse Catalogue
            </button>
            <button
              type="button"
              onClick={onExplorePatterns}
              className="bg-light-surface-container-lowest text-ink border border-light-outline-variant px-5 py-2.5 font-label text-label-lg hover:bg-butter transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Patterns &amp; Care
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
