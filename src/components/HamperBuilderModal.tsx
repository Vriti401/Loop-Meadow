import { useEffect, useState } from 'react';
import { Check, Gift, ShoppingBag, X } from 'lucide-react';
import { formatINR, Product, PRODUCTS } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface HamperBuilderModalProps {
  open: boolean;
  onClose: () => void;
  onAddHamperToBag: (products: Product[], ribbonColor: string, note: string) => void;
}

const RIBBON_OPTIONS = [
  { name: 'Blush Pink', swatch: '#F6DCDA', border: '#D99B97' },
  { name: 'Soft Lavender', swatch: '#E8E0F4', border: '#9F8BC2' },
  { name: 'Meadow Sage', swatch: '#DCE8DF', border: '#6B9979' },
  { name: 'Warm Cream', swatch: '#F7F1E3', border: '#C9B996' },
];

export function HamperBuilderModal({
  open,
  onClose,
  onAddHamperToBag,
}: HamperBuilderModalProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'daisy-market-tote',
    'meadow-frog-plush',
  ]);
  const [ribbon, setRibbon] = useState(RIBBON_OPTIONS[0].name);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const toggleItem = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 5) return prev;
      return [...prev, id];
    });
  };

  const selectedProducts = PRODUCTS.filter((p) => selectedIds.includes(p.id));
  const total = selectedProducts.reduce((sum, p) => sum + p.price, 0);
  const canAdd = selectedProducts.length >= 2;

  const handleConfirm = () => {
    if (!canAdd) return;
    onAddHamperToBag(selectedProducts, ribbon, note.trim());
    setNote('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="hamper-builder-title"
      className="fixed inset-0 z-50 bg-ink/60 flex items-center justify-center p-4 sm:p-6 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface border border-light-outline-variant w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div
          className="px-6 py-4 border-b border-light-outline-variant flex items-center justify-between gap-4"
          style={{ background: 'linear-gradient(90deg, #F6DCDA 0%, #E8E0F4 55%, #DCE8DF 100%)' }}
        >
          <div className="flex items-center gap-2.5">
            <Gift className="w-5 h-5 text-ink" aria-hidden="true" />
            <div>
              <h2 id="hamper-builder-title" className="font-headline text-headline-sm text-ink">
                Create Your Own Gift Hamper
              </h2>
              <p className="text-label-sm text-ink/80">
                Choose 2 to 5 handmade pieces · complimentary ribbon wrap &amp; card
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close hamper builder"
            className="inline-flex items-center justify-center w-9 h-9 bg-light-surface-container-lowest border border-light-outline-variant hover:bg-ink hover:text-light-surface transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-12">
          {/* Item Picker */}
          <div className="lg:col-span-8 p-6 border-b lg:border-b-0 lg:border-r border-light-outline-variant">
            <div className="flex items-center justify-between mb-4">
              <span className="text-label-sm uppercase text-light-primary">
                1. Pick Your Pieces ({selectedIds.length}/5 selected)
              </span>
              {selectedIds.length >= 5 && (
                <span className="text-label-sm text-ink">Maximum 5 items per hamper</span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PRODUCTS.map((product) => {
                const isSelected = selectedIds.includes(product.id);
                const disabled = !isSelected && selectedIds.length >= 5;
                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => toggleItem(product.id)}
                    disabled={disabled}
                    aria-pressed={isSelected}
                    className={`text-left p-3 border transition-colors flex items-center gap-3 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                      isSelected
                        ? 'bg-butter/60 border-ink'
                        : 'bg-light-surface-container-lowest border-light-outline-variant/60 hover:bg-light-surface-container-low'
                    }`}
                  >
                    <div
                      className={`w-14 h-14 border border-light-outline-variant shrink-0 overflow-hidden ${product.bgClass}`}
                    >
                      <StudioImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackBgClass={product.bgClass}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-headline text-sm font-bold text-ink truncate">
                        {product.name}
                      </div>
                      <div className="text-label-sm text-light-on-surface-variant tabular-nums">
                        {formatINR(product.price)} · {product.dimension}
                      </div>
                    </div>
                    <div
                      className={`w-6 h-6 border flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-ink border-ink text-light-surface'
                          : 'border-light-outline-variant bg-light-surface'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Gift Wrap & Summary */}
          <div className="lg:col-span-4 p-6 bg-light-surface-container-low flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-5">
              <div>
                <span className="text-label-sm uppercase text-light-primary block mb-2.5">
                  2. Choose Ribbon Hue
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {RIBBON_OPTIONS.map((opt) => {
                    const active = ribbon === opt.name;
                    return (
                      <button
                        key={opt.name}
                        type="button"
                        onClick={() => setRibbon(opt.name)}
                        aria-pressed={active}
                        className={`px-3 py-2 border text-left flex items-center gap-2 font-label text-label-sm cursor-pointer transition-colors ${
                          active
                            ? 'bg-light-surface-container-lowest border-ink text-ink font-semibold'
                            : 'bg-light-surface border-light-outline-variant/50 text-light-on-surface-variant hover:border-ink'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border shrink-0"
                          style={{ backgroundColor: opt.swatch, borderColor: opt.border }}
                        />
                        <span className="truncate">{opt.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-sm uppercase text-light-primary">
                  3. Handwritten Gift Note (optional)
                </span>
                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  maxLength={140}
                  placeholder="Write a warm short note for the kraft tag..."
                  className="px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-ink resize-none"
                />
              </label>

              <div className="border-t border-light-outline-variant/40 pt-4 flex flex-col gap-1.5 text-body-sm">
                <div className="flex justify-between">
                  <span className="text-light-on-surface-variant">Selected items</span>
                  <span className="tabular-nums font-semibold text-ink">
                    {selectedProducts.length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-light-on-surface-variant">Gift box &amp; {ribbon} ribbon</span>
                  <span className="text-success font-medium">Included</span>
                </div>
                <div className="flex justify-between text-headline-sm font-headline text-ink pt-2 border-t border-light-outline-variant/40">
                  <span>Hamper Total</span>
                  <span className="tabular-nums">{formatINR(total)}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {!canAdd && (
                <p className="text-label-sm text-light-error">
                  Select at least 2 crochet pieces to build a gift hamper.
                </p>
              )}
              <button
                type="button"
                disabled={!canAdd}
                onClick={handleConfirm}
                className="w-full inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary border border-light-outline-variant py-3 font-label text-label-lg hover:bg-ink transition-colors disabled:opacity-40 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="tabular-nums">Add Hamper to Bag · {formatINR(total)}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
