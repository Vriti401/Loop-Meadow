import { useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw, Search, X } from 'lucide-react';
import {
  CategoryFilter,
  FiberFilter,
  formatINR,
  PriceFilter,
  Product,
  PRODUCTS,
} from '../data/studioData';
import { StudioImage } from './StudioImage';

interface CatalogueViewProps {
  catFilter: CategoryFilter;
  fiberFilter: FiberFilter;
  priceFilter: PriceFilter;
  searchQuery: string;
  onChangeCat: (val: CategoryFilter) => void;
  onChangeFiber: (val: FiberFilter) => void;
  onChangePrice: (val: PriceFilter) => void;
  onChangeSearch: (val: string) => void;
  onResetFilters: () => void;
  onAddToBag: (product: Product, option?: string) => void;
  onSelectProduct: (product: Product) => void;
}

type SortKey = 'featured' | 'price-asc' | 'price-desc';

const CATEGORY_CHIPS: { key: CategoryFilter; label: string; hoverClass: string }[] = [
  { key: 'all', label: 'All Pieces', hoverClass: 'hover:bg-butter' },
  { key: 'bags', label: 'Bags & Totes', hoverClass: 'hover:bg-marigold' },
  { key: 'wearables', label: 'Wearables', hoverClass: 'hover:bg-sage' },
  { key: 'amigurumi', label: 'Amigurumi', hoverClass: 'hover:bg-coral' },
  { key: 'home', label: 'Home & Throws', hoverClass: 'hover:bg-periwinkle' },
];

const FIBER_OPTIONS: { key: FiberFilter; label: string }[] = [
  { key: 'all', label: 'All Fibers' },
  { key: 'cotton', label: 'Combed Cotton' },
  { key: 'merino', label: 'Merino Wool' },
  { key: 'chenille', label: 'Plush Chenille' },
];

const PRICE_OPTIONS: { key: PriceFilter; label: string }[] = [
  { key: 'all', label: 'All Prices' },
  { key: 'under1200', label: 'Under ₹1,200' },
  { key: '1200to2500', label: '₹1,200 – ₹2,500' },
  { key: '2500plus', label: '₹2,500+' },
];

export function CatalogueView({
  catFilter,
  fiberFilter,
  priceFilter,
  searchQuery,
  onChangeCat,
  onChangeFiber,
  onChangePrice,
  onChangeSearch,
  onResetFilters,
  onAddToBag,
  onSelectProduct,
}: CatalogueViewProps) {
  const [sortBy, setSortBy] = useState<SortKey>('featured');
  const [careOpen, setCareOpen] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = catFilter === 'all' || p.category === catFilter;
    const matchFiber = fiberFilter === 'all' || p.fiber === fiberFilter;
    const matchPrice =
      priceFilter === 'all' ||
      (priceFilter === 'under1200' && p.price < 1200) ||
      (priceFilter === '1200to2500' && p.price >= 1200 && p.price <= 2500) ||
      (priceFilter === '2500plus' && p.price > 2500);
    const matchSearch =
      !normalizedQuery ||
      p.name.toLowerCase().includes(normalizedQuery) ||
      p.shortDesc.toLowerCase().includes(normalizedQuery) ||
      p.fiberLabel.toLowerCase().includes(normalizedQuery) ||
      p.categoryLabel.toLowerCase().includes(normalizedQuery);
    return matchCat && matchFiber && matchPrice && matchSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0;
  });

  const hasActiveFilters =
    catFilter !== 'all' ||
    fiberFilter !== 'all' ||
    priceFilter !== 'all' ||
    normalizedQuery.length > 0;

  return (
    <main className="flex-1">
      {/* Catalogue Header & Category Filter Bar */}
      <section className="bg-butter border-b border-light-outline-variant">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-label-sm uppercase text-light-primary block mb-2">
                FINISHED HANDMADE PIECES
              </span>
              <h1 className="font-display text-display-md-mobile md:text-display-md text-ink">
                Crochet Catalogue
              </h1>
            </div>
            <span className="text-label-sm uppercase text-ink tabular-nums">
              SHOWING {filtered.length} OF {PRODUCTS.length} PIECES
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter by category"
            >
              {CATEGORY_CHIPS.map((chip) => {
                const active = catFilter === chip.key;
                return (
                  <button
                    key={chip.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeCat(chip.key)}
                    className={`inline-flex items-center rounded-full border px-4 py-1.5 font-label text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-ink text-light-surface border-ink'
                        : `bg-light-surface-container-lowest text-ink border-light-outline-variant ${chip.hoverClass}`
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
              <div className="relative flex-1 sm:flex-none sm:w-56">
                <Search
                  className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onChangeSearch(e.target.value)}
                  placeholder="Search pieces..."
                  aria-label="Search crochet pieces"
                  className="w-full h-9 pl-9 pr-8 bg-light-surface-container-lowest border border-light-outline-variant text-ink font-body text-body-sm placeholder:text-light-outline"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onChangeSearch('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-ink hover:text-light-primary cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                aria-label="Sort crochet pieces"
                className="h-9 px-3 bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-lg text-ink cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Main 3-Col Product Grid + Right Filter & Care Rail */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Crochet Product Grid */}
          <div className="lg:col-span-9">
            {filtered.length === 0 ? (
              <div className="border border-light-outline-variant bg-light-surface-container-low p-12 text-center flex flex-col items-center gap-4">
                <h2 className="font-headline text-headline-md text-ink">
                  No pieces match those filters
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                  Try widening the yarn fiber, price range, or search keyword to browse all{' '}
                  {PRODUCTS.length} handmade pieces.
                </p>
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary border border-light-outline-variant px-5 py-2.5 font-label text-label-lg hover:bg-ink transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Reset Filters</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
                {filtered.map((product) => (
                  <article
                    key={product.id}
                    className="bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between h-full transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className={`aspect-square w-full border-b border-light-outline-variant overflow-hidden block cursor-pointer group ${product.bgClass}`}
                        aria-label={`View details for ${product.name}`}
                      >
                        <StudioImage
                          src={product.image}
                          alt={product.imageAlt}
                          fallbackBgClass={product.bgClass}
                          fallbackLabel={product.name}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </button>
                      <div className="p-5 flex flex-col gap-2">
                        <span className="text-label-sm uppercase text-light-primary">
                          {product.categoryLabel} · {product.fiberLabel}
                        </span>
                        <div className="flex items-baseline justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="font-headline text-headline-sm text-ink text-left hover:text-light-primary transition-colors cursor-pointer"
                          >
                            {product.name}
                          </button>
                          <span className="font-label text-label-lg text-ink tabular-nums shrink-0">
                            {formatINR(product.price)}
                          </span>
                        </div>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {product.shortDesc}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 py-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                      <span className="text-label-sm text-light-on-surface-variant uppercase tabular-nums">
                        {product.dimension}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddToBag(product)}
                        className="bg-light-primary text-light-on-primary border border-light-outline-variant px-4 py-2 font-label text-label-lg hover:bg-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Add to Bag
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Persistent Right Filter & Care Rail */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 border border-light-outline-variant bg-light-surface-container-lowest flex flex-col">
            <div className="p-5 border-b border-light-outline-variant bg-marigold flex items-start justify-between gap-2">
              <div>
                <span className="text-label-sm uppercase text-ink block mb-1">
                  REFINE CATALOGUE
                </span>
                <h2 className="font-headline text-headline-sm text-ink">
                  Yarn Fiber &amp; Price
                </h2>
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="text-label-sm uppercase text-ink underline hover:text-light-primary whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="p-5 border-b border-light-outline-variant flex flex-col gap-3">
              <span className="text-label-sm uppercase text-light-on-surface-variant">
                YARN FIBER
              </span>
              <div className="flex flex-col gap-2">
                {FIBER_OPTIONS.map((opt) => {
                  const active = fiberFilter === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onChangeFiber(opt.key)}
                      className={`text-left px-3 py-2 border font-label text-label-lg transition-colors cursor-pointer ${
                        active
                          ? 'border-ink bg-ink text-light-surface'
                          : 'border-light-outline-variant bg-light-surface-container-low text-ink hover:bg-butter'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-5 border-b border-light-outline-variant flex flex-col gap-3">
              <span className="text-label-sm uppercase text-light-on-surface-variant">
                PRICE RANGE
              </span>
              <div className="flex flex-col gap-2">
                {PRICE_OPTIONS.map((opt) => {
                  const active = priceFilter === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onChangePrice(opt.key)}
                      className={`text-left px-3 py-2 border font-label text-label-lg tabular-nums transition-colors cursor-pointer ${
                        active
                          ? 'border-ink bg-ink text-light-surface'
                          : 'border-light-outline-variant bg-light-surface-container-low text-ink hover:bg-butter'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Expandable Washing & Blocking Care Note */}
            <div className="p-5 bg-periwinkle flex flex-col gap-3">
              <button
                type="button"
                aria-expanded={careOpen}
                onClick={() => setCareOpen((open) => !open)}
                className="flex items-center justify-between w-full text-left cursor-pointer"
              >
                <span className="font-headline text-headline-sm text-ink">
                  Washing &amp; Care Guide
                </span>
                {careOpen ? (
                  <ChevronUp className="w-5 h-5 text-ink shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-ink shrink-0" aria-hidden="true" />
                )}
              </button>
              {careOpen && (
                <div className="font-body text-body-sm text-ink flex flex-col gap-2 pt-2 border-t border-light-outline-variant animate-fade-in">
                  <p>
                    <strong>Cotton Totes &amp; Hats:</strong> Cold gentle wash in a mesh laundry
                    bag, reshape damp, and air dry flat.
                  </p>
                  <p>
                    <strong>Merino Knitwear:</strong> Hand-soak in cool water with wool wash;
                    press water out in a towel.
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
