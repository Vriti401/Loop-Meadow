import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { formatINR, Guide, GUIDES, Product, PRODUCTS } from '../data/studioData';
import { BlogPost } from '../data/blogData';
import { StudioImage } from './StudioImage';

/* =========================================================================
   GUIDE READER MODAL
   ========================================================================= */

interface GuideReaderModalProps {
  guideId: number | null;
  savedGuideIds: number[];
  onClose: () => void;
  onSelectGuide: (guideId: number) => void;
  onToggleSave: (guideId: number) => void;
}

export function GuideReaderModal({
  guideId,
  savedGuideIds,
  onClose,
  onSelectGuide,
  onToggleSave,
}: GuideReaderModalProps) {
  useEffect(() => {
    if (guideId === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [guideId, onClose]);

  if (guideId === null) return null;
  const currentIdx = GUIDES.findIndex((g) => g.id === guideId);
  const guide = GUIDES[currentIdx] ?? GUIDES[0];
  const prevGuide = GUIDES[(currentIdx - 1 + GUIDES.length) % GUIDES.length];
  const nextGuide = GUIDES[(currentIdx + 1) % GUIDES.length];
  const isSaved = savedGuideIds.includes(guide.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
      className="fixed inset-0 z-50 bg-ink/60 flex items-center justify-center p-4 sm:p-6 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface border border-light-outline-variant max-w-2xl w-full max-h-[88vh] flex flex-col">
        <div className="px-6 py-4 bg-butter border-b border-light-outline-variant flex items-center justify-between gap-4">
          <span className="text-label-sm uppercase text-ink tabular-nums truncate">
            {guide.meta}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(guide.id)}
              aria-label={isSaved ? 'Remove bookmark' : 'Save guide'}
              aria-pressed={isSaved}
              className={`inline-flex items-center gap-1.5 px-3 h-9 border border-light-outline-variant font-label text-label-sm uppercase cursor-pointer transition-colors ${
                isSaved
                  ? 'bg-ink text-light-surface'
                  : 'bg-light-surface-container-lowest text-ink hover:bg-marigold'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close guide"
              className="inline-flex items-center justify-center w-9 h-9 bg-light-surface-container-lowest border border-light-outline-variant hover:bg-ink hover:text-light-surface transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto flex-1">
          <div className={`aspect-[16/9] border-b border-light-outline-variant ${guide.bgClass}`}>
            <StudioImage
              src={guide.image}
              alt={guide.imageAlt}
              fallbackBgClass={guide.bgClass}
              fallbackLabel={guide.title}
            />
          </div>

          <div className="p-6 sm:p-8 flex flex-col gap-5">
            <h2
              id="guide-modal-title"
              className="font-headline text-headline-lg text-ink text-balance"
            >
              {guide.title}
            </h2>

            <div className="font-body text-body-md text-light-on-surface-variant flex flex-col gap-4 text-pretty">
              {guide.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {guide.stitchKey && (
              <div className="border border-light-outline-variant bg-light-surface-container-lowest">
                <div className="px-4 py-2.5 bg-periwinkle border-b border-light-outline-variant">
                  <span className="text-label-sm uppercase text-ink">US Stitch Chart Key</span>
                </div>
                <table className="w-full text-left border-collapse">
                  <tbody className="divide-y divide-light-outline-variant text-body-sm">
                    {guide.stitchKey.map((s) => (
                      <tr key={s.abbr}>
                        <td className="px-4 py-2.5 font-mono text-ink w-16 text-center border-r border-light-outline-variant">
                          {s.symbol}
                        </td>
                        <td className="px-4 py-2.5 font-semibold text-ink w-20 font-mono">
                          {s.abbr}
                        </td>
                        <td className="px-4 py-2.5 text-ink font-medium">{s.name}</td>
                        <td className="px-4 py-2.5 text-light-on-surface-variant hidden sm:table-cell">
                          {s.meaning}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {guide.materials && (
              <div className="border border-light-outline-variant bg-light-surface-container-low p-5">
                <span className="text-label-sm uppercase text-light-primary block mb-2">
                  Materials &amp; Hook
                </span>
                <ul className="list-disc pl-5 flex flex-col gap-1.5 text-body-sm text-ink">
                  {guide.materials.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            )}

            {guide.details && (
              <div className="border border-light-outline-variant bg-light-surface-container-lowest p-5">
                <span className="text-label-sm uppercase text-light-primary block mb-2">
                  Studio Notes &amp; Steps
                </span>
                <ol className="list-decimal pl-5 flex flex-col gap-1.5 text-body-sm text-ink">
                  {guide.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>

        <div className="px-6 py-3 bg-light-surface-container-low border-t border-light-outline-variant flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectGuide(prevGuide.id)}
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-ink hover:text-light-primary cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>
          <span className="text-label-sm uppercase text-light-on-surface-variant tabular-nums">
            {currentIdx + 1} / {GUIDES.length}
          </span>
          <button
            type="button"
            onClick={() => onSelectGuide(nextGuide.id)}
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-ink hover:text-light-primary cursor-pointer"
          >
            <span>Next Guide</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   PRODUCT DETAIL MODAL
   ========================================================================= */

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, option: string) => void;
}

export function ProductDetailModal({ product, onClose, onAddToBag }: ProductDetailModalProps) {
  const [selectedOption, setSelectedOption] = useState('');

  useEffect(() => {
    if (product) setSelectedOption(product.options[0] ?? '');
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 bg-ink/60 flex items-center justify-center p-4 sm:p-6 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface border border-light-outline-variant max-w-3xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-9 h-9 bg-light-surface-container-lowest border border-light-outline-variant hover:bg-ink hover:text-light-surface transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div
          className={`md:col-span-6 border-b md:border-b-0 md:border-r border-light-outline-variant aspect-square md:aspect-auto ${product.bgClass}`}
        >
          <StudioImage
            src={product.image}
            alt={product.imageAlt}
            fallbackBgClass={product.bgClass}
            fallbackLabel={product.name}
          />
        </div>

        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-3">
            <span className="text-label-sm uppercase text-light-primary pr-8">
              {product.categoryLabel} · {product.fiberLabel}
            </span>
            <h2 id="product-modal-title" className="font-headline text-headline-lg text-ink">
              {product.name}
            </h2>
            <div className="flex items-baseline gap-3">
              <span className="font-display text-headline-md text-ink tabular-nums">
                {formatINR(product.price)}
              </span>
              <span className="text-label-sm uppercase text-light-on-surface-variant tabular-nums">
                {product.dimension}
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              {product.longDesc}
            </p>

            {/* Variant / Option Selector */}
            <div className="pt-2">
              <span className="text-label-sm uppercase text-ink block mb-2">
                {product.optionLabel}
              </span>
              <div className="flex flex-wrap gap-2">
                {product.options.map((opt) => {
                  const active = selectedOption === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedOption(opt)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 border font-label text-label-lg transition-colors cursor-pointer ${
                        active
                          ? 'bg-ink text-light-surface border-ink'
                          : 'bg-light-surface-container-lowest text-ink border-light-outline-variant hover:bg-butter'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-light-outline-variant pt-3 mt-1 flex flex-col gap-1.5 text-body-sm text-light-on-surface-variant">
              <p>
                <strong className="text-ink">Fiber:</strong> {product.materials}
              </p>
              <p>
                <strong className="text-ink">Care:</strong> {product.careNote}
              </p>
              <p className="text-label-sm uppercase text-success pt-1">{product.batchNote}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToBag(product, selectedOption || product.options[0]);
              onClose();
            }}
            className="w-full inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary border border-light-outline-variant py-3 font-label text-label-lg hover:bg-ink transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="tabular-nums">Add to Bag · {formatINR(product.price)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   GLOBAL SEARCH MODAL
   ========================================================================= */

interface SearchModalProps {
  open: boolean;
  blogPosts: BlogPost[];
  onClose: () => void;
  onPickProduct: (product: Product) => void;
  onPickGuide: (guide: Guide) => void;
  onPickBlog: (slug: string) => void;
  onViewAllResults: (query: string) => void;
}

export function SearchModal({
  open,
  blogPosts,
  onClose,
  onPickProduct,
  onPickGuide,
  onPickBlog,
  onViewAllResults,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matchedProducts = q
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.fiberLabel.toLowerCase().includes(q)
      )
    : PRODUCTS.slice(0, 4);

  const matchedGuides = q
    ? GUIDES.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.shortDesc.toLowerCase().includes(q) ||
          g.topicLabel.toLowerCase().includes(q)
      )
    : GUIDES.slice(0, 3);

  const publishedBlogs = blogPosts
    .filter((b) => b.status === 'published')
    .sort((a, b) => a.order - b.order);

  const matchedBlogs = q
    ? publishedBlogs.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.excerpt.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q) ||
          b.keywords.some((k) => k.toLowerCase().includes(q))
      )
    : publishedBlogs.slice(0, 3);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Studio"
      className="fixed inset-0 z-50 bg-ink/60 flex items-start justify-center pt-16 sm:pt-24 p-4 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface border border-light-outline-variant w-full max-w-2xl max-h-[75vh] flex flex-col">
        <div className="p-4 border-b border-light-outline-variant bg-butter flex items-center gap-3">
          <Search className="w-5 h-5 text-ink shrink-0" aria-hidden="true" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && q) {
                onViewAllResults(query);
                onClose();
              }
            }}
            placeholder="Search crochet pieces, yarn fibers, or pattern guides..."
            className="flex-1 bg-transparent text-ink font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex items-center justify-center w-8 h-8 bg-light-surface-container-lowest border border-light-outline-variant hover:bg-ink hover:text-light-surface cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 divide-y divide-light-outline-variant">
          <div className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-label-sm uppercase text-light-primary">
                {q ? `Matching Pieces (${matchedProducts.length})` : 'Popular Crochet Pieces'}
              </span>
              {q && matchedProducts.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onViewAllResults(query);
                    onClose();
                  }}
                  className="text-label-sm uppercase text-ink underline hover:text-light-primary cursor-pointer"
                >
                  Filter in Catalogue →
                </button>
              )}
            </div>
            {matchedProducts.length === 0 ? (
              <p className="text-body-sm text-light-on-surface-variant">
                No pieces match &ldquo;{query}&rdquo;.
              </p>
            ) : (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchedProducts.map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onPickProduct(p);
                        onClose();
                      }}
                      className="w-full p-2.5 border border-light-outline-variant bg-light-surface-container-lowest hover:bg-butter transition-colors flex items-center gap-3 text-left cursor-pointer"
                    >
                      <div
                        className={`w-12 h-12 border border-light-outline-variant shrink-0 overflow-hidden ${p.bgClass}`}
                      >
                        <StudioImage src={p.image} alt={p.imageAlt} fallbackBgClass={p.bgClass} />
                      </div>
                      <div className="min-w-0">
                        <div className="font-headline text-sm font-bold text-ink truncate">
                          {p.name}
                        </div>
                        <div className="text-label-sm text-light-on-surface-variant tabular-nums">
                          {p.categoryLabel} · {formatINR(p.price)}
                        </div>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="p-5">
            <span className="text-label-sm uppercase text-light-primary block mb-3">
              {q ? `Pattern & Care Guides (${matchedGuides.length})` : 'Library Guides'}
            </span>
            {matchedGuides.length === 0 ? (
              <p className="text-body-sm text-light-on-surface-variant">
                No guides match &ldquo;{query}&rdquo;.
              </p>
            ) : (
              <ul className="flex flex-col gap-2">
                {matchedGuides.map((g) => (
                  <li key={g.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onPickGuide(g);
                        onClose();
                      }}
                      className="w-full px-3.5 py-2.5 border border-light-outline-variant bg-light-surface-container-lowest hover:bg-sage transition-colors flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="font-headline text-sm font-bold text-ink truncate">
                          {g.title}
                        </div>
                        <div className="text-label-sm text-light-on-surface-variant tabular-nums">
                          {g.topicLabel} · {g.readTime}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 shrink-0 text-ink" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="p-5">
            <span className="text-label-sm uppercase text-light-primary block mb-3">
              {q ? `Crochet Blog Articles (${matchedBlogs.length})` : 'From the Crochet Blog'}
            </span>
            {matchedBlogs.length === 0 ? (
              <p className="text-body-sm text-light-on-surface-variant">
                No blog articles match &ldquo;{query}&rdquo;.
              </p>
            ) : (
              <ul className="flex flex-col gap-2">
                {matchedBlogs.map((b) => (
                  <li key={b.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onPickBlog(b.slug);
                        onClose();
                      }}
                      className="w-full px-3.5 py-2.5 border border-light-outline-variant bg-light-surface-container-lowest hover:bg-butter transition-colors flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="font-headline text-sm font-bold text-ink truncate">
                          {b.title}
                        </div>
                        <div className="text-label-sm text-light-on-surface-variant tabular-nums">
                          {b.category} · {b.readingTime}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 shrink-0 text-ink" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   CUSTOM COLOR ORDER MODAL
   ========================================================================= */

interface CustomOrderModalProps {
  open: boolean;
  onClose: () => void;
}

export function CustomOrderModal({ open, onClose }: CustomOrderModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [piece, setPiece] = useState('Daisy Market Tote');
  const [palette, setPalette] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) {
      setSubmitted(false);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !palette.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-order-title"
      className="fixed inset-0 z-50 bg-ink/60 flex items-center justify-center p-4 sm:p-6 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface border border-light-outline-variant w-full max-w-lg flex flex-col">
        <div className="px-6 py-4 bg-coral border-b border-light-outline-variant flex items-center justify-between gap-4">
          <span className="text-label-sm uppercase text-ink">CUSTOM COLOR ORDERS</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close custom color order form"
            className="inline-flex items-center justify-center w-9 h-9 bg-light-surface-container-lowest border border-light-outline-variant hover:bg-ink hover:text-light-surface cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 flex flex-col gap-4">
            <div className="w-11 h-11 bg-success text-on-success border border-ink flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h2 id="custom-order-title" className="font-headline text-headline-md text-ink">
              Request logged for {name}
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              We have noted your custom palette request for the <strong>{piece}</strong> and will
              share cotton swatch photos at <strong>{email}</strong> within two studio days.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 bg-light-primary text-light-on-primary border border-light-outline-variant py-2.5 font-label text-label-lg hover:bg-ink transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 flex flex-col gap-4">
            <h2 id="custom-order-title" className="font-headline text-headline-md text-ink">
              Request a Custom Colorway
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Tell us which finished piece you would like crocheted in your own cotton or merino
              palette.
            </p>

            <label className="flex flex-col gap-1">
              <span className="text-label-sm uppercase text-ink">Your Name</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Meera Nair"
                className="px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant text-body-sm"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-label-sm uppercase text-ink">Email Address</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="meera@example.com"
                className="px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant text-body-sm"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-label-sm uppercase text-ink">Crochet Piece</span>
              <select
                value={piece}
                onChange={(e) => setPiece(e.target.value)}
                className="px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant text-body-sm"
              >
                {PRODUCTS.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name} ({formatINR(p.price)})
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-label-sm uppercase text-ink">Preferred Colors &amp; Notes</span>
              <textarea
                rows={3}
                required
                value={palette}
                onChange={(e) => setPalette(e.target.value)}
                placeholder="e.g. Cream base with periwinkle and marigold granny squares"
                className="px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant text-body-sm resize-none"
              />
            </label>

            <button
              type="submit"
              className="mt-1 bg-light-primary text-light-on-primary border border-light-outline-variant py-3 font-label text-label-lg hover:bg-ink transition-colors cursor-pointer"
            >
              Send Swatch Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
