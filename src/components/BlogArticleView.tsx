import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Link2,
  PenLine,
} from 'lucide-react';
import {
  BlogPost,
  BrandDetails,
  formatBlogDate,
} from '../data/blogData';
import { StudioImage } from './StudioImage';

interface BlogArticleViewProps {
  post: BlogPost;
  allPosts: BlogPost[];
  brandDetails: BrandDetails;
  onBackToBlog: () => void;
  onOpenArticle: (slug: string) => void;
  onEditArticle: (postId: string) => void;
}

export function BlogArticleView({
  post,
  allPosts,
  brandDetails,
  onBackToBlog,
  onOpenArticle,
  onEditArticle,
}: BlogArticleViewProps) {
  const [readProgress, setReadProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(100);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100))));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [post.slug]);

  const published = [...allPosts]
    .filter((p) => p.status === 'published')
    .sort((a, b) => a.order - b.order);

  const currentIdx = published.findIndex((p) => p.id === post.id);
  const prevPost = currentIdx > 0 ? published[currentIdx - 1] : null;
  const nextPost = currentIdx >= 0 && currentIdx < published.length - 1 ? published[currentIdx + 1] : null;

  // Build Related Articles from explicit relatedSlugs, topped up from other published posts
  const relatedFromSlugs = post.relatedSlugs
    .map((slug) => published.find((p) => p.slug === slug && p.id !== post.id))
    .filter((p): p is BlogPost => Boolean(p));

  const relatedFillers = published.filter(
    (p) => p.id !== post.id && !relatedFromSlugs.some((r) => r.id === p.id)
  );
  const relatedArticles = [...relatedFromSlugs, ...relatedFillers].slice(0, 3);

  const handleCopyUrl = async () => {
    const url = `${window.location.origin}${window.location.pathname}#/blog/${post.slug}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Fallback ignored in restricted frames
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const hasBrandFields = Boolean(
    brandDetails.studioDisplayName ||
      brandDetails.foundedNote ||
      brandDetails.locationNote ||
      brandDetails.tagline
  );

  return (
    <main className="flex-1 bg-light-surface">
      {/* Subtle Reading Progress Bar */}
      <div className="sticky top-[73px] z-20 h-1 w-full bg-light-surface-container-highest">
        <div
          className="h-full bg-light-primary transition-[width] duration-100"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* Breadcrumb & Draft Notice */}
      <div className="border-b border-light-outline-variant/25 bg-light-surface-container-low">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-label-sm">
            <button
              type="button"
              onClick={onBackToBlog}
              className="inline-flex items-center gap-1.5 text-ink hover:text-light-primary cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Crochet Blog</span>
            </button>
            <span aria-hidden="true" className="text-light-outline">
              /
            </span>
            <span className="text-light-on-surface-variant">{post.category}</span>
          </nav>

          <div className="flex items-center gap-2">
            {post.status === 'draft' && (
              <span className="text-label-sm uppercase text-light-error font-semibold mr-2">
                Draft preview
              </span>
            )}
            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-light-outline-variant bg-light-surface-container-lowest text-ink font-label text-label-sm hover:bg-butter transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-success" /> : <Link2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Link copied' : 'Share link'}</span>
            </button>
            <button
              type="button"
              onClick={() => onEditArticle(post.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-light-outline-variant bg-light-surface-container-lowest text-ink font-label text-label-sm hover:bg-marigold transition-colors cursor-pointer"
            >
              <PenLine className="w-3.5 h-3.5" />
              <span>Edit</span>
            </button>
          </div>
        </div>
      </div>

      {/* Article Container */}
      <article className="max-w-[1160px] mx-auto px-4 sm:px-8 py-10 sm:py-14">
        {/* Header */}
        <header className="max-w-3xl mx-auto text-center flex flex-col items-center gap-4 mb-10">
          <div className="flex flex-wrap items-center justify-center gap-2 text-label-sm uppercase text-light-primary">
            <span>{post.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{post.readingTime}</span>
          </div>

          <h1 className="font-display text-display-md-mobile md:text-display-lg text-ink text-balance">
            {post.title}
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-2xl">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 text-body-sm text-light-on-surface-variant pt-2">
            <span className="font-semibold text-ink">{post.author}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.publishedDate} className="tabular-nums">
              Published {formatBlogDate(post.publishedDate)}
            </time>
            {post.updatedDate && post.updatedDate !== post.publishedDate && (
              <>
                <span aria-hidden="true">·</span>
                <time dateTime={post.updatedDate} className="tabular-nums">
                  Updated {formatBlogDate(post.updatedDate)}
                </time>
              </>
            )}
          </div>
        </header>

        {/* Featured Image */}
        <figure className="mb-12">
          <div
            className={`aspect-[16/10] sm:aspect-[16/9] border border-light-outline-variant overflow-hidden ${post.bgClass}`}
          >
            <StudioImage
              src={post.featuredImage}
              alt={post.imageAlt}
              loading="eager"
              decoding="sync"
              fallbackBgClass={post.bgClass}
              fallbackLabel={post.title}
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="text-label-sm text-light-on-surface-variant mt-2.5 text-center max-w-2xl mx-auto">
            {post.imageAlt}
          </figcaption>
        </figure>

        {/* Body Layout: Sticky TOC + Comfortable Reading Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Table of Contents */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 border border-light-outline-variant/35 bg-light-surface-container-low p-5">
            <span className="text-label-sm uppercase text-light-primary block mb-3">
              In this article
            </span>
            <nav aria-label="Article sections">
              <ol className="flex flex-col gap-2 text-body-sm">
                {post.sections.map((section, idx) => (
                  <li key={section.id}>
                    <a
                      href={`#section-${section.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const target = document.getElementById(`section-${section.id}`);
                        if (target) {
                          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                      className="text-light-on-surface-variant hover:text-ink transition-colors flex gap-2 leading-snug"
                    >
                      <span className="font-mono text-label-sm text-light-outline shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{section.heading}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          {/* Main Reading Column */}
          <div className="lg:col-span-9 max-w-[70ch] flex flex-col gap-10">
            {/* Optional Editable Brand Summary Card on Article 1 */}
            {post.isBrandStory && hasBrandFields && (
              <div className="border border-light-outline-variant bg-butter/40 p-6 flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-label-sm uppercase text-light-primary">
                    At a Glance
                  </span>
                  <button
                    type="button"
                    onClick={() => onEditArticle(post.id)}
                    className="text-label-sm text-ink underline hover:text-light-primary cursor-pointer"
                  >
                    Edit brand details
                  </button>
                </div>
                {brandDetails.studioDisplayName && (
                  <p className="font-headline text-headline-sm text-ink">
                    {brandDetails.studioDisplayName}
                  </p>
                )}
                {brandDetails.tagline && (
                  <p className="font-body text-body-md text-ink">{brandDetails.tagline}</p>
                )}
                {(brandDetails.foundedNote || brandDetails.locationNote) && (
                  <p className="text-body-sm text-light-on-surface-variant">
                    {[brandDetails.foundedNote, brandDetails.locationNote]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                )}
                {brandDetails.makerNote && (
                  <p className="text-body-sm text-light-on-surface-variant pt-2 border-t border-light-outline-variant/20">
                    {brandDetails.makerNote}
                  </p>
                )}
              </div>
            )}

            {post.sections.map((section) => (
              <section
                key={section.id}
                id={`section-${section.id}`}
                className="scroll-mt-28 flex flex-col gap-4"
              >
                <h2 className="font-headline text-headline-lg text-ink text-balance">
                  {section.heading}
                </h2>

                {section.paragraphs?.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="font-body text-body-lg text-light-on-surface-variant leading-relaxed text-pretty"
                  >
                    {para}
                  </p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc pl-6 flex flex-col gap-2.5 font-body text-body-md text-ink leading-relaxed">
                    {section.bullets.map((item, bIdx) => (
                      <li key={bIdx}>{item}</li>
                    ))}
                  </ul>
                )}

                {section.steps && section.steps.length > 0 && (
                  <ol className="list-decimal pl-6 flex flex-col gap-3 font-body text-body-md text-ink leading-relaxed">
                    {section.steps.map((step, sIdx) => (
                      <li key={sIdx}>{step}</li>
                    ))}
                  </ol>
                )}

                {section.table && (
                  <div className="border border-light-outline-variant bg-light-surface-container-lowest overflow-x-auto my-2">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-butter border-b border-light-outline-variant">
                          {section.table.headers.map((header) => (
                            <th
                              key={header}
                              className="px-4 py-3 text-label-sm uppercase text-ink whitespace-nowrap"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-light-outline-variant/30 text-body-sm">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="even:bg-light-surface-container-low/50">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 ${
                                  cIdx === 0 ? 'font-semibold text-ink' : 'text-light-on-surface-variant'
                                } ${cIdx === 1 ? 'font-mono text-ink' : ''}`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.subsections?.map((sub, subIdx) => (
                  <div key={subIdx} className="pt-2 flex flex-col gap-3">
                    <h3 className="font-headline text-headline-sm text-ink">{sub.heading}</h3>
                    {sub.paragraphs?.map((para, spIdx) => (
                      <p
                        key={spIdx}
                        className="font-body text-body-md text-light-on-surface-variant leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}
                    {sub.bullets && sub.bullets.length > 0 && (
                      <ul className="list-disc pl-6 flex flex-col gap-2 font-body text-body-md text-ink">
                        {sub.bullets.map((b, sbIdx) => (
                          <li key={sbIdx}>{b}</li>
                        ))}
                      </ul>
                    )}
                    {sub.steps && sub.steps.length > 0 && (
                      <ol className="list-decimal pl-6 flex flex-col gap-2.5 font-body text-body-md text-ink leading-relaxed">
                        {sub.steps.map((st, stIdx) => (
                          <li key={stIdx}>{st}</li>
                        ))}
                      </ol>
                    )}
                  </div>
                ))}

                {section.callout && (
                  <div className="border border-light-outline-variant bg-periwinkle/30 p-5 my-1">
                    <p className="font-headline text-body-md font-bold text-ink mb-1">
                      {section.callout.title}
                    </p>
                    <p className="font-body text-body-sm text-ink leading-relaxed">
                      {section.callout.body}
                    </p>
                  </div>
                )}

                {section.internalLink && (
                  <button
                    type="button"
                    onClick={() => onOpenArticle(section.internalLink!.slug)}
                    className="text-left border border-light-outline-variant bg-sage/30 hover:bg-butter p-5 transition-colors flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div>
                      <span className="font-label text-label-lg text-ink block">
                        {section.internalLink.label}
                      </span>
                      {section.internalLink.description && (
                        <span className="font-body text-body-sm text-light-on-surface-variant block mt-0.5">
                          {section.internalLink.description}
                        </span>
                      )}
                    </div>
                    <ArrowRight className="w-5 h-5 text-ink shrink-0" aria-hidden="true" />
                  </button>
                )}
              </section>
            ))}

            {/* Quiet Topic Metadata (No Pills) */}
            {post.keywords.length > 0 && (
              <div className="pt-6 border-t border-light-outline-variant/30 text-body-sm text-light-on-surface-variant">
                <span className="text-label-sm uppercase text-ink mr-2">Topics:</span>
                {post.keywords.join(' · ')}
              </div>
            )}

            {/* Previous / Next Article Links */}
            <nav
              aria-label="Article pagination"
              className="pt-6 border-t border-light-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {prevPost ? (
                <button
                  type="button"
                  onClick={() => onOpenArticle(prevPost.slug)}
                  className="text-left p-5 border border-light-outline-variant bg-light-surface-container-low hover:bg-butter transition-colors cursor-pointer"
                >
                  <span className="text-label-sm uppercase text-light-on-surface-variant flex items-center gap-1.5 mb-1">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Previous Article
                  </span>
                  <span className="font-headline text-headline-sm text-ink line-clamp-2">
                    {prevPost.title}
                  </span>
                </button>
              ) : (
                <div />
              )}

              {nextPost && (
                <button
                  type="button"
                  onClick={() => onOpenArticle(nextPost.slug)}
                  className="text-left sm:text-right p-5 border border-light-outline-variant bg-light-surface-container-low hover:bg-butter transition-colors cursor-pointer"
                >
                  <span className="text-label-sm uppercase text-light-on-surface-variant flex items-center sm:justify-end gap-1.5 mb-1">
                    Next Article
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-headline text-headline-sm text-ink line-clamp-2">
                    {nextPost.title}
                  </span>
                </button>
              )}
            </nav>
          </div>
        </div>
      </article>

      {/* Related Articles Section */}
      {relatedArticles.length > 0 && (
        <section className="border-t border-light-outline-variant bg-light-surface-container-low py-12">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
              <div>
                <span className="text-label-sm uppercase text-light-primary block mb-1">
                  Keep Reading
                </span>
                <h2 className="font-headline text-headline-lg text-ink">Related Articles</h2>
              </div>
              <button
                type="button"
                onClick={onBackToBlog}
                className="font-label text-label-lg text-ink border-b border-ink pb-0.5 hover:text-light-primary hover:border-light-primary cursor-pointer"
              >
                All Blog Articles →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {relatedArticles.map((related) => (
                <article
                  key={related.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between h-full transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(related.slug)}
                      className={`aspect-[4/3] w-full border-b border-light-outline-variant overflow-hidden block cursor-pointer group ${related.bgClass}`}
                      aria-label={`Read related article: ${related.title}`}
                    >
                      <StudioImage
                        src={related.featuredImage}
                        alt={related.imageAlt}
                        loading="lazy"
                        fallbackBgClass={related.bgClass}
                        fallbackLabel={related.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>
                    <div className="p-6 flex flex-col gap-2">
                      <span className="text-label-sm uppercase text-light-primary tabular-nums">
                        {related.category} · {related.readingTime}
                      </span>
                      <h3 className="font-headline text-headline-sm text-ink">
                        <button
                          type="button"
                          onClick={() => onOpenArticle(related.slug)}
                          className="text-left hover:text-light-primary transition-colors cursor-pointer"
                        >
                          {related.title}
                        </button>
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-2">
                        {related.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 py-3.5 border-t border-light-outline-variant/25 flex items-center justify-between text-body-sm">
                    <time dateTime={related.publishedDate} className="text-light-on-surface-variant tabular-nums">
                      {formatBlogDate(related.publishedDate)}
                    </time>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(related.slug)}
                      className="font-label text-label-sm text-light-primary hover:underline cursor-pointer"
                    >
                      Read →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
