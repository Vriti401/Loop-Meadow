import { useEffect } from 'react';
import { BlogPost } from '../data/blogData';

interface SeoOptions {
  isBlogSection: boolean;
  article?: BlogPost | null;
}

const DEFAULT_TITLE = 'Loop & Meadow — Handmade Crochet Studio';
const DEFAULT_DESCRIPTION =
  'Small-batch handmade crochet bags, wearables, amigurumi plushies, home throws, and studio pattern & care library.';
const BLOG_TITLE = 'Crochet Blog — Stories, Beginner Guides, Yarn & Gift Ideas';
const BLOG_DESCRIPTION =
  'Explore our handmade crochet story, step-by-step beginner guide, 5 easy crochet projects, yarn selection tips, and creative handmade gift ideas.';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(data: Record<string, unknown> | null) {
  const id = 'crochet-blog-jsonld';
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!data) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data, null, 2);
}

/**
 * Dynamically updates document `<title>`, meta description, canonical URL,
 * Open Graph / Twitter cards, and Schema.org Article JSON-LD structured data.
 */
export function useBlogSeo({ isBlogSection, article }: SeoOptions) {
  useEffect(() => {
    const baseUrl = `${window.location.origin}${window.location.pathname}`;

    if (article) {
      const canonical = `${baseUrl}#/blog/${article.slug}`;
      const imageUrl = article.featuredImage.startsWith('http')
        ? article.featuredImage
        : `${window.location.origin}${article.featuredImage}`;

      document.title = article.seoTitle || article.title;
      upsertMeta('name', 'description', article.metaDescription);
      upsertMeta('name', 'keywords', article.keywords.join(', '));
      upsertMeta('property', 'og:type', 'article');
      upsertMeta('property', 'og:title', article.seoTitle || article.title);
      upsertMeta('property', 'og:description', article.metaDescription);
      upsertMeta('property', 'og:url', canonical);
      upsertMeta('property', 'og:image', imageUrl);
      upsertMeta('property', 'article:published_time', article.publishedDate);
      upsertMeta('property', 'article:modified_time', article.updatedDate || article.publishedDate);
      upsertMeta('property', 'article:section', article.category);
      upsertMeta('name', 'twitter:card', 'summary_large_image');
      upsertMeta('name', 'twitter:title', article.seoTitle || article.title);
      upsertMeta('name', 'twitter:description', article.metaDescription);
      upsertMeta('name', 'twitter:image', imageUrl);
      upsertCanonical(canonical);

      upsertJsonLd({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.seoTitle || article.title,
        description: article.metaDescription,
        image: [imageUrl],
        datePublished: article.publishedDate,
        dateModified: article.updatedDate || article.publishedDate,
        articleSection: article.category,
        keywords: article.keywords.join(', '),
        author: {
          '@type': 'Person',
          name: article.author || 'Studio Journal',
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonical,
        },
      });
      return;
    }

    if (isBlogSection) {
      const canonical = `${baseUrl}#/blog`;
      document.title = BLOG_TITLE;
      upsertMeta('name', 'description', BLOG_DESCRIPTION);
      upsertMeta('property', 'og:type', 'website');
      upsertMeta('property', 'og:title', BLOG_TITLE);
      upsertMeta('property', 'og:description', BLOG_DESCRIPTION);
      upsertMeta('property', 'og:url', canonical);
      upsertMeta('name', 'twitter:card', 'summary_large_image');
      upsertMeta('name', 'twitter:title', BLOG_TITLE);
      upsertMeta('name', 'twitter:description', BLOG_DESCRIPTION);
      upsertCanonical(canonical);

      upsertJsonLd({
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'Crochet Blog',
        description: BLOG_DESCRIPTION,
        url: canonical,
      });
      return;
    }

    // Restore storefront defaults outside Blog views
    document.title = DEFAULT_TITLE;
    upsertMeta('name', 'description', DEFAULT_DESCRIPTION);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:title', DEFAULT_TITLE);
    upsertMeta('property', 'og:description', DEFAULT_DESCRIPTION);
    upsertMeta('property', 'og:url', baseUrl);
    upsertCanonical(baseUrl);
    upsertJsonLd(null);
  }, [isBlogSection, article]);
}
