import { FormEvent, useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  BagItem,
  formatINR,
  FREE_TOTE_THRESHOLD,
  PRODUCTS,
  STANDARD_SHIPPING_FEE,
} from '../data/studioData';
import { StudioImage } from './StudioImage';

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
  onShopCatalogue: () => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

export function BagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
  onShopCatalogue,
}: BagDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [cityPin, setCityPin] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNo: string;
    total: number;
    itemCount: number;
    paymentLabel: string;
    name: string;
  } | null>(null);

  useEffect(() => {
    if (!open) {
      setStep('bag');
      setFormError('');
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const enrichedItems = items
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product, lineTotal: product.price * item.qty };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = enrichedItems.reduce((sum, entry) => sum + entry.lineTotal, 0);
  const totalCount = enrichedItems.reduce((sum, entry) => sum + entry.qty, 0);
  const qualifiesForTote = subtotal >= FREE_TOTE_THRESHOLD;
  const remainingForTote = Math.max(0, FREE_TOTE_THRESHOLD - subtotal);
  const shippingFee = subtotal === 0 || qualifiesForTote ? 0 : STANDARD_SHIPPING_FEE;
  const grandTotal = subtotal + shippingFee;
  const toteProgressPct = Math.min(100, Math.round((subtotal / FREE_TOTE_THRESHOLD) * 100));

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim() || !cityPin.trim()) {
      setFormError('Please fill in your name, phone number, street address, and city / PIN code.');
      return;
    }
    setFormError('');
    const orderNo = `LM-${1042 + Math.floor(Math.random() * 80)}`;
    const paymentLabel =
      paymentMethod === 'upi'
        ? 'UPI Transfer'
        : paymentMethod === 'card'
          ? 'Credit / Debit Card'
          : 'Cash on Delivery';

    setConfirmedOrder({
      orderNo,
      total: grandTotal,
      itemCount: totalCount,
      paymentLabel,
      name: fullName.trim(),
    });
    onClearBag();
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/60 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface border-l border-light-outline-variant w-full max-w-md h-full flex flex-col animate-drawer-in">
        {/* Drawer Header */}
        <div className="px-6 py-4 bg-butter border-b border-light-outline-variant flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="p-1 hover:text-light-primary cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <span className="font-headline text-headline-sm text-ink tabular-nums">
              {step === 'bag'
                ? `Your Bag (${totalCount})`
                : step === 'checkout'
                  ? 'Order Details'
                  : 'Order Confirmed'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag drawer"
            className="inline-flex items-center justify-center w-9 h-9 bg-light-surface-container-lowest border border-light-outline-variant hover:bg-ink hover:text-light-surface transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Tote Progress Bar */}
        {step === 'bag' && enrichedItems.length > 0 && (
          <div className="px-6 py-3 bg-light-surface-container-low border-b border-light-outline-variant">
            <div className="flex items-center justify-between text-label-sm text-ink mb-2">
              {qualifiesForTote ? (
                <span className="font-semibold text-success">
                  Free cotton storage tote unlocked with your order
                </span>
              ) : (
                <span className="tabular-nums">
                  Add {formatINR(remainingForTote)} more for a free cotton tote &amp; shipping
                </span>
              )}
              <span className="tabular-nums font-mono">{toteProgressPct}%</span>
            </div>
            <div className="h-2 w-full bg-light-surface-container-highest border border-light-outline-variant overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  qualifiesForTote ? 'bg-success' : 'bg-marigold'
                }`}
                style={{ width: `${toteProgressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="p-8 flex flex-col items-start gap-5">
              <div className="w-12 h-12 bg-success text-on-success border border-ink flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-label-sm uppercase text-light-primary block mb-1">
                  ORDER #{confirmedOrder.orderNo}
                </span>
                <h3 className="font-headline text-headline-lg text-ink text-balance">
                  Thank you, {confirmedOrder.name}.
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-2">
                  Your handmade batch order is confirmed and queued for steam-blocking and cotton
                  twine wrapping. We will call or message before dispatch.
                </p>
              </div>
              <div className="w-full border border-light-outline-variant bg-light-surface-container-lowest divide-y divide-light-outline-variant">
                <div className="px-4 py-3 flex justify-between text-body-sm">
                  <span className="text-light-on-surface-variant">Items</span>
                  <span className="font-semibold text-ink tabular-nums">
                    {confirmedOrder.itemCount} handmade{' '}
                    {confirmedOrder.itemCount === 1 ? 'piece' : 'pieces'}
                  </span>
                </div>
                <div className="px-4 py-3 flex justify-between text-body-sm">
                  <span className="text-light-on-surface-variant">Payment</span>
                  <span className="font-semibold text-ink">{confirmedOrder.paymentLabel}</span>
                </div>
                <div className="px-4 py-3 flex justify-between text-body-sm bg-butter">
                  <span className="font-semibold text-ink">Total Paid / Due</span>
                  <span className="font-bold text-ink tabular-nums">
                    {formatINR(confirmedOrder.total)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onShopCatalogue();
                }}
                className="w-full bg-light-primary text-light-on-primary border border-light-outline-variant py-3 font-label text-label-lg hover:bg-ink transition-colors cursor-pointer"
              >
                Continue Browsing Catalogue
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="lm-checkout-form" onSubmit={handleCheckoutSubmit} className="p-6 flex flex-col gap-4">
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Enter delivery details below. Orders above {formatINR(FREE_TOTE_THRESHOLD)} ship
                free with a complimentary cotton storage tote.
              </p>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-sm uppercase text-ink">Full Name</span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Aarav Mehta"
                  className="px-3 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-ink"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-sm uppercase text-ink">Phone Number</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98200 00000"
                  className="px-3 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-ink tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-sm uppercase text-ink">Street Address</span>
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Flat 4B, Maple Lane, Indiranagar"
                  className="px-3 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-ink resize-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-sm uppercase text-ink">City &amp; PIN Code</span>
                <input
                  type="text"
                  value={cityPin}
                  onChange={(e) => setCityPin(e.target.value)}
                  placeholder="Bengaluru 560038"
                  className="px-3 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-ink"
                />
              </label>

              <fieldset className="flex flex-col gap-2 pt-1">
                <legend className="text-label-sm uppercase text-ink mb-1">Payment Method</legend>
                {(
                  [
                    { key: 'upi', label: 'UPI (GPay / PhonePe / BHIM)' },
                    { key: 'card', label: 'Credit or Debit Card' },
                    { key: 'cod', label: 'Cash on Delivery' },
                  ] as const
                ).map((opt) => (
                  <label
                    key={opt.key}
                    className={`flex items-center gap-3 px-3 py-2.5 border cursor-pointer transition-colors ${
                      paymentMethod === opt.key
                        ? 'bg-butter border-ink text-ink'
                        : 'bg-light-surface-container-lowest border-light-outline-variant text-ink hover:bg-light-surface-container-low'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === opt.key}
                      onChange={() => setPaymentMethod(opt.key)}
                      className="accent-ink"
                    />
                    <span className="font-label text-label-lg">{opt.label}</span>
                  </label>
                ))}
              </fieldset>

              {formError && (
                <p
                  role="alert"
                  className="px-3 py-2 bg-light-error-container text-light-on-error-container border border-light-error text-body-sm"
                >
                  {formError}
                </p>
              )}
            </form>
          ) : enrichedItems.length === 0 ? (
            <div className="p-10 text-center flex flex-col items-center gap-4">
              <div className="w-14 h-14 border border-ink bg-light-surface-container-low flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-ink" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-headline-md text-ink">Your bag is empty</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant max-w-xs">
                Browse our small-batch crochet totes, wearables, amigurumi plushies, and home
                throws.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onShopCatalogue();
                }}
                className="bg-light-primary text-light-on-primary border border-light-outline-variant px-6 py-2.5 font-label text-label-lg hover:bg-ink transition-colors cursor-pointer"
              >
                Explore Catalogue
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-light-outline-variant">
              {enrichedItems.map((entry) => (
                <li key={entry.key} className="p-5 flex gap-4 bg-light-surface-container-lowest">
                  <div
                    className={`w-20 h-20 border border-light-outline-variant overflow-hidden shrink-0 ${entry.product.bgClass}`}
                  >
                    <StudioImage
                      src={entry.product.image}
                      alt={entry.product.imageAlt}
                      fallbackBgClass={entry.product.bgClass}
                      fallbackLabel={entry.product.name}
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between gap-2 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-headline text-headline-sm text-ink truncate">
                          {entry.product.name}
                        </h3>
                        <p className="text-label-sm text-light-on-surface-variant">
                          {entry.option}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(entry.key)}
                        aria-label={`Remove ${entry.product.name}`}
                        className="p-1 text-light-on-surface-variant hover:text-light-error cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-light-outline-variant bg-light-surface">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.key, -1)}
                          aria-label={`Decrease quantity of ${entry.product.name}`}
                          className="w-8 h-8 flex items-center justify-center hover:bg-marigold transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center font-label text-label-lg tabular-nums">
                          {entry.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.key, 1)}
                          aria-label={`Increase quantity of ${entry.product.name}`}
                          className="w-8 h-8 flex items-center justify-center hover:bg-marigold transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="font-label text-label-lg text-ink tabular-nums">
                        {formatINR(entry.lineTotal)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {step !== 'confirmed' && enrichedItems.length > 0 && (
          <div className="p-6 border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-3">
            <div className="flex justify-between text-body-sm text-ink">
              <span>Subtotal</span>
              <span className="tabular-nums font-semibold">{formatINR(subtotal)}</span>
            </div>
            <div className="flex justify-between text-body-sm text-ink">
              <span>Shipping</span>
              <span className="tabular-nums">
                {shippingFee === 0 ? 'Free' : formatINR(shippingFee)}
              </span>
            </div>
            {qualifiesForTote && (
              <div className="flex justify-between text-body-sm text-success font-medium">
                <span>Cotton Storage Tote</span>
                <span>Included</span>
              </div>
            )}
            <div className="flex justify-between text-headline-sm font-headline text-ink pt-2 border-t border-light-outline-variant">
              <span>Total</span>
              <span className="tabular-nums">{formatINR(grandTotal)}</span>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full mt-1 bg-light-primary text-light-on-primary border border-light-outline-variant py-3 font-label text-label-lg hover:bg-ink transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="lm-checkout-form"
                className="w-full mt-1 bg-light-primary text-light-on-primary border border-light-outline-variant py-3 font-label text-label-lg hover:bg-ink transition-colors cursor-pointer"
              >
                Place Order · {formatINR(grandTotal)}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
