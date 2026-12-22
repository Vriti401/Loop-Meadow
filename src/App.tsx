import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  BagItem,
  CategoryFilter,
  FiberFilter,
  PriceFilter,
  Product,
  RouteKey,
  TopicFilter,
} from './data/studioData';
import {
  BlogPost,
  BrandDetails,
  DEFAULT_BRAND_DETAILS,
  INITIAL_BLOG_POSTS,
} from './data/blogData';
import { useBlogSeo } from './hooks/useBlogSeo';
import { SiteFooter, SiteHeader } from './components/HeaderFooter';
import { HomeView } from './components/HomeView';
import { CatalogueView } from './components/CatalogueView';
import { PatternsView } from './components/PatternsView';
import { BlogListView } from './components/BlogListView';
import { BlogArticleView } from './components/BlogArticleView';
import { BlogAdminView } from './components/BlogAdminView';
import { BagDrawer } from './components/BagDrawer';
import {
  CustomOrderModal,
  GuideReaderModal,
  ProductDetailModal,
  SearchModal,
} from './components/Modals';
import { HamperBuilderModal } from './components/HamperBuilderModal';

const BAG_STORAGE_KEY = 'loop-meadow-bag-v1';
const SAVED_GUIDES_STORAGE_KEY = 'loop-meadow-saved-guides-v1';
const BLOG_POSTS_STORAGE_KEY = 'loop-meadow-blog-posts-v1';
const BRAND_DETAILS_STORAGE_KEY = 'loop-meadow-brand-details-v1';

const DEFAULT_BAG: BagItem[] = [
  {
    key: 'daisy-market-tote::Marigold & Cream',
    productId: 'daisy-market-tote',
    option: 'Marigold & Cream',
    qty: 1,
  },
  {
    key: 'meadow-frog-plush::Coral Blush',
    productId: 'meadow-frog-plush',
    option: 'Coral Blush',
    qty: 1,
  },
];

interface ParsedRoute {
  route: RouteKey;
  blogSlug: string | null;
  blogAdmin: boolean;
}

function parseHashRoute(): ParsedRoute {
  const hashRaw = window.location.hash.replace(/^#\/?/, '').trim();
  const pathRaw = window.location.pathname.replace(/^\/+|\/+$/g, '').trim();
  const raw = hashRaw || pathRaw;
  const [first, second] = raw.split('/');
  const head = (first || '').toLowerCase();

  if (head === 'catalogue') {
    return { route: 'catalogue', blogSlug: null, blogAdmin: false };
  }
  if (head === 'patterns') {
    return { route: 'patterns', blogSlug: null, blogAdmin: false };
  }
  if (head === 'blog') {
    if ((second || '').toLowerCase() === 'admin') {
      return { route: 'blog', blogSlug: null, blogAdmin: true };
    }
    if (second) {
      return { route: 'blog', blogSlug: decodeURIComponent(second), blogAdmin: false };
    }
    return { route: 'blog', blogSlug: null, blogAdmin: false };
  }
  return { route: 'home', blogSlug: null, blogAdmin: false };
}

function loadInitialBag(): BagItem[] {
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return DEFAULT_BAG;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_BAG;
  } catch {
    return DEFAULT_BAG;
  }
}

function loadSavedGuides(): number[] {
  try {
    const raw = window.localStorage.getItem(SAVED_GUIDES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadBlogPosts(): BlogPost[] {
  try {
    const raw = window.localStorage.getItem(BLOG_POSTS_STORAGE_KEY);
    if (!raw) return INITIAL_BLOG_POSTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_BLOG_POSTS;
  } catch {
    return INITIAL_BLOG_POSTS;
  }
}

function loadBrandDetails(): BrandDetails {
  try {
    const raw = window.localStorage.getItem(BRAND_DETAILS_STORAGE_KEY);
    if (!raw) return DEFAULT_BRAND_DETAILS;
    return { ...DEFAULT_BRAND_DETAILS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_BRAND_DETAILS;
  }
}

export default function App() {
  const initial = parseHashRoute();
  const [route, setRoute] = useState<RouteKey>(initial.route);
  const [blogSlug, setBlogSlug] = useState<string | null>(initial.blogSlug);
  const [blogAdmin, setBlogAdmin] = useState<boolean>(initial.blogAdmin);
  const [editPostId, setEditPostId] = useState<string | null>(null);

  // Catalogue filters
  const [catFilter, setCatFilter] = useState<CategoryFilter>('all');
  const [fiberFilter, setFiberFilter] = useState<FiberFilter>('all');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Pattern & Care library filters + bookmarks
  const [topicFilter, setTopicFilter] = useState<TopicFilter>('all');
  const [savedGuideIds, setSavedGuideIds] = useState<number[]>(() => loadSavedGuides());

  // Blog posts + editable Brand Story details
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => loadBlogPosts());
  const [brandDetails, setBrandDetails] = useState<BrandDetails>(() => loadBrandDetails());

  // Bag state (initialized with 2 items matching Stitch header "Bag (2)")
  const [bagItems, setBagItems] = useState<BagItem[]>(() => loadInitialBag());

  // Overlays & toast
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [customOrderOpen, setCustomOrderOpen] = useState(false);
  const [hamperBuilderOpen, setHamperBuilderOpen] = useState(false);
  const [activeGuideId, setActiveGuideId] = useState<number | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const activeArticle =
    route === 'blog' && blogSlug && !blogAdmin
      ? blogPosts.find((p) => p.slug === blogSlug) ?? null
      : null;

  // Dynamic SEO tags (title, meta description, canonical, OG, JSON-LD)
  useBlogSeo({
    route,
    isBlogSection: route === 'blog',
    article: activeArticle,
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_GUIDES_STORAGE_KEY, JSON.stringify(savedGuideIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedGuideIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BLOG_POSTS_STORAGE_KEY, JSON.stringify(blogPosts));
    } catch {
      // Ignore storage quota errors
    }
  }, [blogPosts]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BRAND_DETAILS_STORAGE_KEY, JSON.stringify(brandDetails));
    } catch {
      // Ignore storage quota errors
    }
  }, [brandDetails]);

  useEffect(() => {
    const syncFromUrl = () => {
      const parsed = parseHashRoute();
      setRoute(parsed.route);
      setBlogSlug(parsed.blogSlug);
      setBlogAdmin(parsed.blogAdmin);
      if (!parsed.blogAdmin) setEditPostId(null);
    };
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const navigate = useCallback(
    (
      nextRoute: RouteKey,
      opts?: { cat?: CategoryFilter; fiber?: FiberFilter; topic?: TopicFilter; query?: string }
    ) => {
      if (opts?.cat !== undefined) setCatFilter(opts.cat);
      if (opts?.fiber !== undefined) setFiberFilter(opts.fiber);
      if (opts?.topic !== undefined) setTopicFilter(opts.topic);
      if (opts?.query !== undefined) setSearchQuery(opts.query);

      setRoute(nextRoute);
      setBlogSlug(null);
      setBlogAdmin(false);
      setEditPostId(null);

      const nextPath = nextRoute === 'home' ? '/' : `/${nextRoute}`;
      if (window.location.pathname !== nextPath || window.location.hash) {
        window.history.pushState({}, '', nextPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const openBlogArticle = useCallback((slug: string) => {
    setRoute('blog');
    setBlogSlug(slug);
    setBlogAdmin(false);
    setEditPostId(null);
    const nextPath = `/blog/${encodeURIComponent(slug)}`;
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState({}, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openBlogAdmin = useCallback((postIdToEdit?: string) => {
    setRoute('blog');
    setBlogSlug(null);
    setBlogAdmin(true);
    setEditPostId(postIdToEdit ?? null);
    const nextPath = '/blog/admin';
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState({}, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoToCatalogue = useCallback(
    (opts?: { cat?: CategoryFilter; fiber?: FiberFilter }) => {
      setCatFilter(opts?.cat ?? 'all');
      setFiberFilter(opts?.fiber ?? 'all');
      setPriceFilter('all');
      setSearchQuery('');
      navigate('catalogue');
    },
    [navigate]
  );

  const handleResetCatalogueFilters = useCallback(() => {
    setCatFilter('all');
    setFiberFilter('all');
    setPriceFilter('all');
    setSearchQuery('');
  }, []);

  const handleAddToBag = useCallback(
    (product: Product, option?: string) => {
      const chosenOption = option ?? product.options[0] ?? 'Standard';
      const key = `${product.id}::${chosenOption}`;
      setBagItems((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
        }
        return [...prev, { key, productId: product.id, option: chosenOption, qty: 1 }];
      });
      showToast(`Added "${product.name}" to bag`);
    },
    [showToast]
  );

  const handleAddHamperToBag = useCallback(
    (products: Product[], ribbonColor: string, note: string) => {
      const noteTag = note ? ` · Note: "${note.slice(0, 40)}"` : '';
      const optionLabel = `Gift Hamper (${ribbonColor} Ribbon)${noteTag}`;
      setBagItems((prev) => {
        const next = [...prev];
        products.forEach((product) => {
          const key = `${product.id}::${optionLabel}`;
          const existingIdx = next.findIndex((i) => i.key === key);
          if (existingIdx >= 0) {
            next[existingIdx] = { ...next[existingIdx], qty: next[existingIdx].qty + 1 };
          } else {
            next.push({ key, productId: product.id, option: optionLabel, qty: 1 });
          }
        });
        return next;
      });
      showToast(`Added custom ${products.length}-piece hamper to bag`);
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleClearBag = useCallback(() => {
    setBagItems([]);
  }, []);

  const handleToggleSaveGuide = useCallback(
    (guideId: number) => {
      setSavedGuideIds((prev) => {
        const exists = prev.includes(guideId);
        showToast(exists ? 'Removed from saved guides' : 'Saved guide to your library');
        return exists ? prev.filter((id) => id !== guideId) : [...prev, guideId];
      });
    },
    [showToast]
  );

  const handleOpenGuideFromAnywhere = useCallback(
    (guideId: number) => {
      if (route !== 'patterns') {
        navigate('patterns');
      }
      setActiveGuideId(guideId);
    },
    [navigate, route]
  );

  // Blog Admin Actions
  const handleSaveBlogPost = useCallback(
    (saved: BlogPost) => {
      setBlogPosts((prev) => {
        const exists = prev.some((p) => p.id === saved.id);
        if (exists) {
          return prev.map((p) => (p.id === saved.id ? saved : p));
        }
        return [...prev, saved];
      });
      showToast(
        saved.status === 'published'
          ? `Published "${saved.title}"`
          : `Saved draft "${saved.title}"`
      );
    },
    [showToast]
  );

  const handleDeleteBlogPost = useCallback(
    (postId: string) => {
      setBlogPosts((prev) => prev.filter((p) => p.id !== postId));
      showToast('Article deleted');
    },
    [showToast]
  );

  const handleTogglePublishPost = useCallback(
    (postId: string) => {
      setBlogPosts((prev) =>
        prev.map((p) => {
          if (p.id !== postId) return p;
          const nextStatus = p.status === 'published' ? 'draft' : 'published';
          showToast(
            nextStatus === 'published'
              ? `Published "${p.title}"`
              : `Moved "${p.title}" to drafts`
          );
          return { ...p, status: nextStatus };
        })
      );
    },
    [showToast]
  );

  const handleMoveBlogPost = useCallback((postId: string, direction: 'up' | 'down') => {
    setBlogPosts((prev) => {
      const sorted = [...prev].sort((a, b) => a.order - b.order);
      const idx = sorted.findIndex((p) => p.id === postId);
      if (idx === -1) return prev;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= sorted.length) return prev;
      const copy = [...sorted];
      const [moved] = copy.splice(idx, 1);
      copy.splice(targetIdx, 0, moved);
      return copy.map((post, i) => ({ ...post, order: i + 1 }));
    });
  }, []);

  const handleSaveBrandDetails = useCallback(
    (details: BrandDetails) => {
      setBrandDetails(details);
      showToast('Saved brand story details');
    },
    [showToast]
  );

  const handleResetBlogDefaults = useCallback(() => {
    setBlogPosts(INITIAL_BLOG_POSTS);
    setBrandDetails(DEFAULT_BRAND_DETAILS);
    showToast('Restored default blog articles');
  }, [showToast]);

  const bagCount = bagItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <SiteHeader
        route={route}
        bagCount={bagCount}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenBag={() => setBagOpen(true)}
      />

      {route === 'home' && (
        <HomeView
          brandDetails={brandDetails}
          onSaveBrandDetails={handleSaveBrandDetails}
          onGoToCatalogue={handleGoToCatalogue}
          onOpenHamperBuilder={() => setHamperBuilderOpen(true)}
          onOpenStory={() => openBlogArticle('our-crochet-story')}
          onGoToPatterns={() => navigate('patterns', { topic: 'all' })}
          onOpenGuide={handleOpenGuideFromAnywhere}
          onAddToBag={handleAddToBag}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />
      )}

      {route === 'catalogue' && (
        <CatalogueView
          catFilter={catFilter}
          fiberFilter={fiberFilter}
          priceFilter={priceFilter}
          searchQuery={searchQuery}
          onChangeCat={setCatFilter}
          onChangeFiber={setFiberFilter}
          onChangePrice={setPriceFilter}
          onChangeSearch={setSearchQuery}
          onResetFilters={handleResetCatalogueFilters}
          onAddToBag={handleAddToBag}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />
      )}

      {route === 'patterns' && (
        <PatternsView
          topicFilter={topicFilter}
          savedGuideIds={savedGuideIds}
          onChangeTopic={setTopicFilter}
          onOpenGuide={(id) => setActiveGuideId(id)}
          onToggleSaveGuide={handleToggleSaveGuide}
        />
      )}

      {route === 'blog' && blogAdmin && (
        <BlogAdminView
          posts={blogPosts}
          brandDetails={brandDetails}
          initialEditPostId={editPostId}
          onSavePost={handleSaveBlogPost}
          onDeletePost={handleDeleteBlogPost}
          onTogglePublish={handleTogglePublishPost}
          onMovePost={handleMoveBlogPost}
          onSaveBrandDetails={handleSaveBrandDetails}
          onResetDefaults={handleResetBlogDefaults}
          onBackToBlog={() => navigate('blog')}
          onPreviewArticle={openBlogArticle}
        />
      )}

      {route === 'blog' && !blogAdmin && activeArticle && (
        <BlogArticleView
          post={activeArticle}
          allPosts={blogPosts}
          brandDetails={brandDetails}
          onBackToBlog={() => navigate('blog')}
          onOpenArticle={openBlogArticle}
          onEditArticle={(postId) => openBlogAdmin(postId)}
        />
      )}

      {route === 'blog' && !blogAdmin && !activeArticle && (
        <BlogListView
          posts={blogPosts}
          brandDetails={brandDetails}
          onOpenArticle={openBlogArticle}
          onOpenAdmin={() => openBlogAdmin()}
          onExploreShop={() => handleGoToCatalogue({ cat: 'all' })}
          onExplorePatterns={() => navigate('patterns', { topic: 'all' })}
        />
      )}

      <SiteFooter
        onNavigate={navigate}
        onOpenCustomOrder={() => setCustomOrderOpen(true)}
        onOpenBlogAdmin={() => openBlogAdmin()}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-40 bg-ink text-light-surface border border-light-outline-variant px-5 py-3 flex items-center gap-3 animate-fade-in"
        >
          <CheckCircle2 className="w-5 h-5 text-marigold shrink-0" aria-hidden="true" />
          <span className="font-label text-label-lg">{toastMessage}</span>
        </div>
      )}

      {/* Drawers & Modals */}
      <BagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
        onShopCatalogue={() => handleGoToCatalogue({ cat: 'all' })}
      />

      <GuideReaderModal
        guideId={activeGuideId}
        savedGuideIds={savedGuideIds}
        onClose={() => setActiveGuideId(null)}
        onSelectGuide={(id) => setActiveGuideId(id)}
        onToggleSave={handleToggleSaveGuide}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
      />

      <SearchModal
        open={searchOpen}
        blogPosts={blogPosts}
        onClose={() => setSearchOpen(false)}
        onPickProduct={(p) => setSelectedProduct(p)}
        onPickGuide={(g) => handleOpenGuideFromAnywhere(g.id)}
        onPickBlog={(slug) => openBlogArticle(slug)}
        onViewAllResults={(q) => navigate('catalogue', { cat: 'all', fiber: 'all', query: q })}
      />

      <CustomOrderModal
        open={customOrderOpen}
        onClose={() => setCustomOrderOpen(false)}
      />

      <HamperBuilderModal
        open={hamperBuilderOpen}
        onClose={() => setHamperBuilderOpen(false)}
        onAddHamperToBag={handleAddHamperToBag}
      />
    </div>
  );
}
