import { useEffect } from 'react';
import { BlogPost } from '../data/blogData';
import { RouteKey } from '../data/studioData';

interface SeoOptions {
  route: RouteKey;
  isBlogSection: boolean;
  article?: BlogPost | null;
}

const DEFAULT_TITLE = 'Loop & Meadow — Handmade Crochet Studio & Gift Hampers';
const DEFAULT_DESCRIPTION =
  'Discover small-batch handmade crochet bags, flowers, wearables, amigurumi plushies, personalized gift hampers, and beginner crochet guides by Vriti Parekh.';
const CATALOGUE_TITLE = 'Crochet Catalogue — Handmade Bags, Wearables & Plushies | Loop & Meadow';
const CATALOGUE_DESCRIPTION =
  'Browse handmade crochet market totes, scalloped cardigans, bucket hats, amigurumi plushies, and cozy home throws crafted in small batches.';
const PATTERNS_TITLE = 'Pattern & Care Library — Washing, Blocking & Yarn Guides | Loop & Meadow';
const PATTERNS_DESCRIPTION =
  'Learn how to wash, block, and care for cotton, merino, and chenille crochet pieces alongside practical stitch guides from Loop & Meadow.';
const BLOG_TITLE = 'Crochet Blog — Stories, Beginner Guides, Yarn & Gift Ideas | Loop & Meadow';
const BLOG_DESCRIPTION =
  'Explore our handmade crochet story, step-by-step beginner guide, 5 easy crochet projects, yarn selection tips, and creative handmade gift ideas.';
const DEFAULT_OG_IMAGE_PATH = '/src/assets/images/blog_crochet_story_1797829762645.jpg';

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
 * Open Graph / Twitter cards, and page-specific Schema.org JSON-LD while
 * preserving the root Organization/WebSite schema in `index.html`.
 */
export function useBlogSeo({ route, isBlogSection, article }: SeoOptions) {
  useEffect(() => {
    const origin = window.location.origin;
    const defaultOgImage = `${origin}${DEFAULT_OG_IMAGE_PATH}`;

    if (article) {
      const canonical = `${origin}/blog/${article.slug}`;
      const imageUrl = article.featuredImage.startsWith('http')
        ? article.featuredImage
        : `${origin}${article.featuredImage}`;

      document.title = article.seoTitle || article.title;
      upsertMeta('name', 'description', article.metaDescription);
      upsertMeta('name', 'keywords', article.keywords.join(', '));
      upsertMeta('property', 'og:type', 'article');
      upsertMeta('property', 'og:site_name', 'Loop & Meadow');
      upsertMeta('property', 'og:title', article.seoTitle || article.title);
      upsertMeta('property', 'og:description', article.metaDescription);
      upsertMeta('property', 'og:url', canonical);
      upsertMeta('property', 'og:image', imageUrl);
      upsertMeta('property', 'og:image:alt', article.imageAlt || article.title);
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
          name: article.author || 'Vriti Parekh',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Loop & Meadow',
          url: `${origin}/`,
          logo: {
            '@type': 'ImageObject',
            url: defaultOgImage,
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonical,
        },
      });
      return;
    }

    if (isBlogSection) {
      const canonical = `${origin}/blog`;
      document.title = BLOG_TITLE;
      upsertMeta('name', 'description', BLOG_DESCRIPTION);
      upsertMeta('property', 'og:type', 'website');
      upsertMeta('property', 'og:site_name', 'Loop & Meadow');
      upsertMeta('property', 'og:title', BLOG_TITLE);
      upsertMeta('property', 'og:description', BLOG_DESCRIPTION);
      upsertMeta('property', 'og:url', canonical);
      upsertMeta('property', 'og:image', defaultOgImage);
      upsertMeta('name', 'twitter:card', 'summary_large_image');
      upsertMeta('name', 'twitter:title', BLOG_TITLE);
      upsertMeta('name', 'twitter:description', BLOG_DESCRIPTION);
      upsertMeta('name', 'twitter:image', defaultOgImage);
      upsertCanonical(canonical);

      upsertJsonLd({
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'Loop & Meadow Crochet Blog',
        description: BLOG_DESCRIPTION,
        url: canonical,
        publisher: {
          '@type': 'Organization',
          name: 'Loop & Meadow',
          url: `${origin}/`,
        },
      });
      return;
    }

    if (route === 'catalogue') {
      const canonical = `${origin}/catalogue`;
      document.title = CATALOGUE_TITLE;
      upsertMeta('name', 'description', CATALOGUE_DESCRIPTION);
      upsertMeta('property', 'og:type', 'website');
      upsertMeta('property', 'og:site_name', 'Loop & Meadow');
      upsertMeta('property', 'og:title', CATALOGUE_TITLE);
      upsertMeta('property', 'og:description', CATALOGUE_DESCRIPTION);
      upsertMeta('property', 'og:url', canonical);
      upsertMeta('property', 'og:image', defaultOgImage);
      upsertMeta('name', 'twitter:card', 'summary_large_image');
      upsertMeta('name', 'twitter:title', CATALOGUE_TITLE);
      upsertMeta('name', 'twitter:description', CATALOGUE_DESCRIPTION);
      upsertMeta('name', 'twitter:image', defaultOgImage);
      upsertCanonical(canonical);
      upsertJsonLd(null);
      return;
    }

    if (route === 'patterns') {
      const canonical = `${origin}/patterns`;
      document.title = PATTERNS_TITLE;
      upsertMeta('name', 'description', PATTERNS_DESCRIPTION);
      upsertMeta('property', 'og:type', 'website');
      upsertMeta('property', 'og:site_name', 'Loop & Meadow');
      upsertMeta('property', 'og:title', PATTERNS_TITLE);
      upsertMeta('property', 'og:description', PATTERNS_DESCRIPTION);
      upsertMeta('property', 'og:url', canonical);
      upsertMeta('property', 'og:image', defaultOgImage);
      upsertMeta('name', 'twitter:card', 'summary_large_image');
      upsertMeta('name', 'twitter:title', PATTERNS_TITLE);
      upsertMeta('name', 'twitter:description', PATTERNS_DESCRIPTION);
      upsertMeta('name', 'twitter:image', defaultOgImage);
      upsertCanonical(canonical);
      upsertJsonLd(null);
      return;
    }

    // Storefront home defaults
    const canonical = `${origin}/`;
    document.title = DEFAULT_TITLE;
    upsertMeta('name', 'description', DEFAULT_DESCRIPTION);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', 'Loop & Meadow');
    upsertMeta('property', 'og:title', DEFAULT_TITLE);
    upsertMeta('property', 'og:description', DEFAULT_DESCRIPTION);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', defaultOgImage);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', DEFAULT_TITLE);
    upsertMeta('name', 'twitter:description', DEFAULT_DESCRIPTION);
    upsertMeta('name', 'twitter:image', defaultOgImage);
    upsertCanonical(canonical);
    upsertJsonLd(null);
  }, [route, isBlogSection, article]);
}
