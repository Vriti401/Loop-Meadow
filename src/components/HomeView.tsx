import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Gift, PenLine, Save } from 'lucide-react';
import {
  CategoryFilter,
  FiberFilter,
  formatINR,
  GUIDES,
  Product,
  PRODUCTS,
  STUDIO_IMAGES,
} from '../data/studioData';
import { BrandDetails } from '../data/blogData';
import { StudioImage } from './StudioImage';
import { CrochetMotionAccents } from './CrochetMotionAccents';

interface HomeViewProps {
  brandDetails: BrandDetails;
  onSaveBrandDetails: (details: BrandDetails) => void;
  onGoToCatalogue: (opts?: { cat?: CategoryFilter; fiber?: FiberFilter }) => void;
  onOpenHamperBuilder: () => void;
  onOpenStory: () => void;
  onOpenGuide: (guideId: number) => void;
  onGoToPatterns: () => void;
  onAddToBag: (product: Product, option?: string) => void;
  onSelectProduct: (product: Product) => void;
}

export function HomeView({
  brandDetails,
  onSaveBrandDetails,
  onGoToCatalogue,
  onOpenHamperBuilder,
  onOpenStory,
  onOpenGuide,
  onGoToPatterns,
  onAddToBag,
  onSelectProduct,
}: HomeViewProps) {
  const bestsellers = PRODUCTS.filter((p) => p.featured);
  const previewGuides = [GUIDES[0], GUIDES[2], GUIDES[1]];

  const cottonCount = PRODUCTS.filter((p) => p.fiber === 'cotton').length;
  const merinoCount = PRODUCTS.filter((p) => p.fiber === 'merino').length;
  const bagCount = PRODUCTS.filter((p) => p.category === 'bags').length;
  const chenilleCount = PRODUCTS.filter((p) => p.fiber === 'chenille').length;

  // Inline editable Meet the Maker state
  const [editingMaker, setEditingMaker] = useState(false);
  const [makerHeadingDraft, setMakerHeadingDraft] = useState(brandDetails.founderHeading);
  const [makerNameDraft, setMakerNameDraft] = useState(brandDetails.founderName || 'Vriti Parekh');
  const [makerIntroDraft, setMakerIntroDraft] = useState(brandDetails.founderIntro);

  useEffect(() => {
    setMakerHeadingDraft(brandDetails.founderHeading);
    setMakerNameDraft(brandDetails.founderName || 'Vriti Parekh');
    setMakerIntroDraft(brandDetails.founderIntro);
  }, [brandDetails.founderHeading, brandDetails.founderName, brandDetails.founderIntro]);

  const handleSaveMakerInline = () => {
    onSaveBrandDetails({
      ...brandDetails,
      founderHeading: makerHeadingDraft.trim() || 'Meet the Maker',
      founderName: makerNameDraft.trim() || 'Vriti Parekh',
      founderIntro:
        makerIntroDraft.trim() ||
        'Every handmade creation begins with a little imagination and a lot of care. Our crochet collection celebrates creativity through thoughtfully designed flowers, accessories, plushies, and personalized gifting experiences.',
    });
    setEditingMaker(false);
  };

  return (
    <main className="flex-1">
      {/* =================================================================
          MEET THE MAKER — ATELIER INTRODUCTION
          ================================================================= */}
      <section className="relative overflow-hidden lm-atelier-bg border-b border-ink/10">
        <CrochetMotionAccents variant="atelier" />

        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-8 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Softly Arched Portrait Frame with Layered Pastel Mattes */}
            <div className="lg:col-span-5 animate-hero-reveal">
              <div className="relative max-w-[330px] sm:max-w-[370px] mx-auto lg:mx-0 lg:ml-auto group">
                {/* Back blush tilted matte */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute inset-0 rounded-t-[8rem] rounded-b-[2rem] -rotate-3 -translate-x-3 translate-y-3 transition-transform duration-500 ease-out group-hover:-rotate-5 group-hover:-translate-x-4"
                  style={{ backgroundColor: 'var(--color-blush)' }}
                />
                {/* Second soft sage matte */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute inset-0 rounded-t-[8rem] rounded-b-[2rem] rotate-2 translate-x-2.5 translate-y-2 transition-transform duration-500 ease-out group-hover:rotate-3 group-hover:translate-x-3.5"
                  style={{ backgroundColor: 'var(--color-sage-soft)' }}
                />

                {/* Primary arch frame with exact uploaded portrait */}
                <div className="relative aspect-[4/5] overflow-hidden rounded-t-[7.5rem] rounded-b-[1.75rem] border-[6px] border-white/95 bg-light-surface-container-low shadow-[0_22px_50px_-20px_rgba(88,65,61,0.34)] animate-portrait-float">
                  <img
                    src="/assets/aistudio/WhatsApp_Image_2026-12-22_at_8.10.02_AM_543e7215.jpeg"
                    alt="Vriti Parekh, founder and crochet maker, smiling warmly in golden sunlight with glasses and wavy shoulder-length dark hair"
                    loading="eager"
                    decoding="sync"
                    className="w-full h-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                  {/* Subtle warm sunlit rim vignette without altering face */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#58413D]/14 via-transparent to-[#FFFBF4]/10"
                  />
                </div>

                {/* Decorative botanical sprig peeking from lower outer corner */}
                <svg
                  aria-hidden="true"
                  className="hidden sm:block pointer-events-none absolute -bottom-5 -left-6 w-20 h-20 animate-sway-gentle"
                  viewBox="0 0 80 80"
                  fill="none"
                >
                  <path
                    d="M52 68 C 40 50, 28 34, 18 14"
                    stroke="#6C9377"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <ellipse cx="26" cy="30" rx="8" ry="4" transform="rotate(-35 26 30)" fill="#DFECE2" stroke="#6C9377" strokeWidth="1" />
                  <ellipse cx="38" cy="46" rx="8" ry="4" transform="rotate(-50 38 46)" fill="#DFECE2" stroke="#6C9377" strokeWidth="1" />
                  <ellipse cx="22" cy="42" rx="7" ry="3.8" transform="rotate(28 22 42)" fill="#F7DCDA" stroke="#D48C87" strokeWidth="1" />
                  <circle cx="17" cy="14" r="5" fill="#F7DCDA" stroke="#D48C87" strokeWidth="1" />
                  <circle cx="17" cy="14" r="2" fill="#F4B942" />
                </svg>
              </div>
            </div>

            {/* Editable Atelier Copy Column */}
            <div className="lg:col-span-7 flex flex-col gap-5 text-center lg:text-left items-center lg:items-start">
              <div className="w-full flex flex-wrap items-center justify-center lg:justify-between gap-3 animate-hero-rise">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-block w-8 h-[1px] bg-light-primary/50"
                  />
                  <span className="text-[13px] tracking-[0.04em] font-medium text-light-primary">
                    Behind the stitches
                  </span>
                </div>
                {!editingMaker && (
                  <button
                    type="button"
                    onClick={() => setEditingMaker(true)}
                    className="inline-flex items-center gap-1.5 text-[12px] text-light-on-surface-variant hover:text-ink underline underline-offset-4 cursor-pointer"
                  >
                    <PenLine className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Edit introduction</span>
                  </button>
                )}
              </div>

              {editingMaker ? (
                <div className="w-full flex flex-col gap-4 rounded-2xl border border-ink/12 bg-white/85 backdrop-blur-sm p-6 shadow-[0_12px_32px_-18px_rgba(88,65,61,0.2)] text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-label-sm text-ink">Heading</span>
                      <input
                        type="text"
                        value={makerHeadingDraft}
                        onChange={(e) => setMakerHeadingDraft(e.target.value)}
                        className="px-4 py-2.5 rounded-xl bg-light-surface-container-lowest border border-ink/15 font-editorial text-headline-sm text-ink"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="text-label-sm text-ink">Maker Name</span>
                      <input
                        type="text"
                        value={makerNameDraft}
                        onChange={(e) => setMakerNameDraft(e.target.value)}
                        className="px-4 py-2.5 rounded-xl bg-light-surface-container-lowest border border-ink/15 font-body text-body-md text-ink"
                      />
                    </label>
                  </div>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-label-sm text-ink">Introduction</span>
                    <textarea
                      rows={4}
                      value={makerIntroDraft}
                      onChange={(e) => setMakerIntroDraft(e.target.value)}
                      className="px-4 py-2.5 rounded-xl bg-light-surface-container-lowest border border-ink/15 font-body text-body-md text-ink resize-y"
                    />
                  </label>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleSaveMakerInline}
                      className="lm-btn-sheen inline-flex items-center gap-1.5 rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 font-label text-label-lg hover:bg-ink transition-colors cursor-pointer"
                    >
                      <Save className="w-4 h-4" aria-hidden="true" />
                      <span>Save Changes</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMakerHeadingDraft(brandDetails.founderHeading);
                        setMakerNameDraft(brandDetails.founderName || 'Vriti Parekh');
                        setMakerIntroDraft(brandDetails.founderIntro);
                        setEditingMaker(false);
                      }}
                      className="rounded-full px-5 py-2.5 border border-ink/15 bg-white font-label text-label-lg text-ink hover:bg-[var(--color-blush-soft)] transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-col gap-2 items-center lg:items-start animate-hero-rise">
                    <h2 className="font-editorial text-[38px] leading-[1.08] sm:text-[48px] lg:text-[54px] font-medium tracking-[-0.025em] text-ink text-balance">
                      {brandDetails.founderHeading || 'Meet the Maker'}
                    </h2>
                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-0.5">
                      <span className="font-editorial-italic text-[22px] sm:text-[25px] leading-tight text-light-primary">
                        {brandDetails.founderName || 'Vriti Parekh'}
                      </span>
                      <span aria-hidden="true" className="text-light-primary/50">·</span>
                      <span className="text-[14px] text-light-on-surface-variant">
                        Founder &amp; Crochet Maker
                      </span>
                    </div>
                  </div>

                  <p className="font-body text-[17px] sm:text-[18px] leading-[1.78] text-light-on-surface-variant text-pretty max-w-[56ch] animate-hero-rise-delay-1">
                    {brandDetails.founderIntro ||
                      'Every handmade creation begins with a little imagination and a lot of care. Our crochet collection celebrates creativity through thoughtfully designed flowers, accessories, plushies, and personalized gifting experiences.'}
                  </p>
                </>
              )}

              {/* Quiet handcrafted highlights */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-[13px] text-light-on-surface-variant/90 pt-1 animate-hero-rise-delay-1">
                <span>Hand-looped in small batches</span>
                <span aria-hidden="true" className="text-light-primary/60">·</span>
                <span>Soft natural yarns</span>
                <span aria-hidden="true" className="text-light-primary/60">·</span>
                <span>Made for thoughtful gifting</span>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-3 animate-hero-rise-delay-2">
                <button
                  type="button"
                  onClick={onOpenStory}
                  className="lm-btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-7 py-3.5 font-label text-[15px] shadow-[0_12px_24px_-12px_rgba(151,43,25,0.5)] transition-all duration-200 hover:bg-ink hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Our Story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Gentle curved transition wave into Curated Collections */}
        <svg
          aria-hidden="true"
          className="block w-full h-8 sm:h-11 -mb-[1px] pointer-events-none"
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 24 C 360 54, 1080 -6, 1440 26 L 1440 48 L 0 48 Z"
            fill="#FDF9F1"
          />
        </svg>
      </section>

      {/* Preserved Twin Arched Lookbook Plates */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 border-b border-light-outline-variant">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-label-sm uppercase text-light-primary block mb-1">
              Curated Collections
            </span>
            <h2 className="font-headline text-headline-lg text-ink text-balance">
              Handmade crochet for closets, couches, and playrooms.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onGoToCatalogue({ cat: 'bags' })}
              className="inline-flex items-center rounded-full bg-light-surface-container-lowest text-ink border border-light-outline-variant px-4 py-1.5 font-label text-label-lg hover:bg-marigold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Bags &amp; Totes
            </button>
            <button
              type="button"
              onClick={() => onGoToCatalogue({ cat: 'wearables' })}
              className="inline-flex items-center rounded-full bg-light-surface-container-lowest text-ink border border-light-outline-variant px-4 py-1.5 font-label text-label-lg hover:bg-sage transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Wearables
            </button>
            <button
              type="button"
              onClick={() => onGoToCatalogue({ cat: 'amigurumi' })}
              className="inline-flex items-center rounded-full bg-light-surface-container-lowest text-ink border border-light-outline-variant px-4 py-1.5 font-label text-label-lg hover:bg-coral transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Amigurumi
            </button>
            <button
              type="button"
              onClick={() => onGoToCatalogue({ cat: 'home' })}
              className="inline-flex items-center rounded-full bg-light-surface-container-lowest text-ink border border-light-outline-variant px-4 py-1.5 font-label text-label-lg hover:bg-periwinkle transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Home Throws
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-light-outline-variant bg-butter rounded-t-full overflow-hidden flex flex-col">
            <button
              type="button"
              onClick={() => onGoToCatalogue({ cat: 'wearables' })}
              className="aspect-[4/3] w-full overflow-hidden block cursor-pointer group"
              aria-label="Shop Wearables — Granny Cardigans and Market Totes"
            >
              <StudioImage
                src={STUDIO_IMAGES.heroLeft}
                alt="Woman wearing a handmade granny-square crochet cardigan and holding a woven market tote"
                fallbackBgClass="bg-butter"
                fallbackLabel="Granny Cardigans & Market Totes"
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </button>
            <div className="bg-light-surface-container-lowest border-t border-light-outline-variant px-5 sm:px-6 py-3 flex items-center justify-between gap-3">
              <span className="text-label-sm uppercase text-ink truncate">
                01 · GRANNY CARDIGANS &amp; MARKET TOTES
              </span>
              <button
                type="button"
                onClick={() => onGoToCatalogue({ cat: 'wearables' })}
                className="font-label text-label-lg text-light-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Shop Wearables →
              </button>
            </div>
          </div>

          <div className="border border-light-outline-variant bg-sage rounded-t-full overflow-hidden flex flex-col">
            <button
              type="button"
              onClick={() => onGoToCatalogue({ cat: 'amigurumi' })}
              className="aspect-[4/3] w-full overflow-hidden block cursor-pointer group"
              aria-label="Shop Plushies — Washable Amigurumi and Beanies"
            >
              <StudioImage
                src={STUDIO_IMAGES.heroRight}
                alt="Handmade crochet amigurumi bear and frog plushies beside a ribbed beanie"
                fallbackBgClass="bg-sage"
                fallbackLabel="Washable Amigurumi & Beanies"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </button>
            <div className="bg-light-surface-container-lowest border-t border-light-outline-variant px-5 sm:px-6 py-3 flex items-center justify-between gap-3">
              <span className="text-label-sm uppercase text-ink truncate">
                02 · WASHABLE AMIGURUMI &amp; BEANIES
              </span>
              <button
                type="button"
                onClick={() => onGoToCatalogue({ cat: 'amigurumi' })}
                className="font-label text-label-lg text-light-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Shop Plushies →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Middle Band + Right Discovery Rail */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-4 bg-light-surface-container-low border border-light-outline-variant p-8 flex flex-col justify-between gap-6">
            <div>
              <span className="text-label-sm uppercase text-light-primary block mb-2">
                TIGHT-TENSION CRAFTSMANSHIP
              </span>
              <h2 className="font-headline text-headline-lg text-ink mb-4 text-balance">
                Every stitch blocked, steamed, and built to last.
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                We crochet with OEKO-TEX certified combed cotton and mulesing-free merino,
                reinforcing tote straps and sewing safety eyes securely for everyday play.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onGoToCatalogue({ cat: 'all' })}
                className="inline-flex items-center justify-center bg-light-primary text-light-on-primary border border-light-outline-variant px-6 py-3 font-label text-label-lg hover:bg-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Browse Full Catalogue
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 border border-light-outline-variant bg-light-surface-container-lowest flex flex-col justify-between">
            <div className="px-5 py-3 border-b border-light-outline-variant flex items-center justify-between gap-2">
              <span className="font-headline text-headline-sm text-ink">Waffle-Stitch Throws</span>
              <span className="text-label-sm uppercase text-light-on-surface-variant tabular-nums font-mono">
                FIG. 02
              </span>
            </div>
            <button
              type="button"
              onClick={() => onGoToCatalogue({ cat: 'home' })}
              className="aspect-[4/3] overflow-hidden block cursor-pointer group flex-1"
              aria-label="Browse home throws and waffle-stitch blankets"
            >
              <StudioImage
                src={STUDIO_IMAGES.blanketThrow}
                alt="Handmade terracotta and cream waffle-stitch crochet throw blanket on wooden chair"
                fallbackBgClass="bg-sage"
                fallbackLabel="Waffle-Stitch Throws"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
            <div className="px-5 py-3 border-t border-light-outline-variant bg-butter">
              <span className="text-label-sm text-ink uppercase">
                MACHINE WASH COLD · FLAT DRY
              </span>
            </div>
          </div>

          <aside className="lg:col-span-4 border border-light-outline-variant bg-light-surface-container-lowest flex flex-col justify-between">
            <div className="p-5 border-b border-light-outline-variant bg-periwinkle">
              <span className="text-label-sm uppercase text-ink block mb-1">QUICK DIRECTORY</span>
              <h3 className="font-headline text-headline-sm text-ink">Shop by Yarn &amp; Stitch</h3>
            </div>
            <ul className="divide-y divide-light-outline-variant flex-1">
              <li>
                <button
                  type="button"
                  onClick={() => onGoToCatalogue({ fiber: 'cotton' })}
                  className="w-full px-5 py-4 flex items-center justify-between hover:bg-light-surface-container-low transition-colors cursor-pointer text-left"
                >
                  <span className="font-label text-label-lg text-ink">Combed Pima Cotton</span>
                  <span className="text-label-sm text-light-on-surface-variant tabular-nums">
                    {cottonCount} PIECES
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onGoToCatalogue({ fiber: 'merino' })}
                  className="w-full px-5 py-4 flex items-center justify-between hover:bg-light-surface-container-low transition-colors cursor-pointer text-left"
                >
                  <span className="font-label text-label-lg text-ink">Chunky Merino Wool</span>
                  <span className="text-label-sm text-light-on-surface-variant tabular-nums">
                    {merinoCount} PIECES
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onGoToCatalogue({ cat: 'bags' })}
                  className="w-full px-5 py-4 flex items-center justify-between hover:bg-light-surface-container-low transition-colors cursor-pointer text-left"
                >
                  <span className="font-label text-label-lg text-ink">Daisy Granny Squares</span>
                  <span className="text-label-sm text-light-on-surface-variant tabular-nums">
                    {bagCount} PIECES
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onGoToCatalogue({ fiber: 'chenille' })}
                  className="w-full px-5 py-4 flex items-center justify-between hover:bg-light-surface-container-low transition-colors cursor-pointer text-left"
                >
                  <span className="font-label text-label-lg text-ink">Plush Chenille Toys</span>
                  <span className="text-label-sm text-light-on-surface-variant tabular-nums">
                    {chenilleCount} {chenilleCount === 1 ? 'PIECE' : 'PIECES'}
                  </span>
                </button>
              </li>
            </ul>
            <div className="p-5 border-t border-light-outline-variant bg-light-surface-container-low">
              <button
                type="button"
                onClick={onGoToPatterns}
                className="w-full font-label text-label-lg text-light-primary flex items-center justify-between hover:underline cursor-pointer"
              >
                <span>Explore Pattern &amp; Care Library</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* 4-Way Crochet Category Hue Block Mosaic */}
      <section className="border-b border-light-outline-variant">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => onGoToCatalogue({ cat: 'bags' })}
            className="text-left bg-marigold text-ink border-b lg:border-b-0 sm:border-r border-light-outline-variant p-8 flex flex-col justify-between min-h-[220px] hover:bg-butter transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between w-full">
              <span className="text-label-sm uppercase tabular-nums">01 · BAGS &amp; TOTES</span>
              <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-headline text-headline-md text-ink mb-1">
                Market &amp; Daisy Totes
              </h3>
              <p className="font-body text-body-sm text-ink">
                Double-strapped cotton carryalls with lined pockets.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onGoToCatalogue({ cat: 'wearables' })}
            className="text-left bg-sage text-ink border-b lg:border-b-0 lg:border-r border-light-outline-variant p-8 flex flex-col justify-between min-h-[220px] hover:bg-butter transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between w-full">
              <span className="text-label-sm uppercase tabular-nums">02 · WEARABLES</span>
              <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-headline text-headline-md text-ink mb-1">
                Cardigans &amp; Bucket Hats
              </h3>
              <p className="font-body text-body-sm text-ink">
                Breathable cotton hats and cozy striped knitwear.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onGoToCatalogue({ cat: 'amigurumi' })}
            className="text-left bg-coral text-ink border-b sm:border-b-0 sm:border-r border-light-outline-variant p-8 flex flex-col justify-between min-h-[220px] hover:bg-butter transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between w-full">
              <span className="text-label-sm uppercase tabular-nums">03 · AMIGURUMI</span>
              <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-headline text-headline-md text-ink mb-1">
                Plush Bears &amp; Frogs
              </h3>
              <p className="font-body text-body-sm text-ink">
                Soft cotton-stuffed companions with embroidered faces.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onGoToCatalogue({ cat: 'home' })}
            className="text-left bg-periwinkle text-ink p-8 flex flex-col justify-between min-h-[220px] hover:bg-butter transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between w-full">
              <span className="text-label-sm uppercase tabular-nums">04 · HOME &amp; THROWS</span>
              <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-headline text-headline-md text-ink mb-1">
                Blankets &amp; Coasters
              </h3>
              <p className="font-body text-body-sm text-ink">
                Heirloom waffle throws and scalloped table sets.
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Bestsellers Catalogue Preview */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 border-b border-light-outline-variant">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
          <div>
            <span className="text-label-sm uppercase text-light-primary block mb-1">
              FRESH OFF THE HOOK
            </span>
            <h2 className="font-headline text-headline-lg text-ink">
              Bestselling Crochet Pieces
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onGoToCatalogue({ cat: 'all' })}
            className="font-label text-label-lg text-ink border-b border-ink pb-0.5 hover:text-light-primary hover:border-light-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            View All {PRODUCTS.length} Pieces →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {bestsellers.map((product) => (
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
      </section>

      {/* Pattern & Care Library Preview */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
          <div>
            <span className="text-label-sm uppercase text-light-primary block mb-1">
              PATTERN &amp; CARE LIBRARY
            </span>
            <h2 className="font-headline text-headline-lg text-ink">
              Stitch Guides &amp; Garment Care
            </h2>
          </div>
          <button
            type="button"
            onClick={onGoToPatterns}
            className="font-label text-label-lg text-ink border-b border-ink pb-0.5 hover:text-light-primary hover:border-light-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Pattern Library →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {previewGuides.map((guide, index) => (
            <button
              key={guide.id}
              type="button"
              onClick={() => onOpenGuide(guide.id)}
              className="text-left bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between h-full hover:bg-butter transition-colors cursor-pointer group"
            >
              <div>
                <div
                  className={`aspect-[4/3] border-b border-light-outline-variant overflow-hidden ${guide.bgClass}`}
                >
                  <StudioImage
                    src={guide.image}
                    alt={guide.imageAlt}
                    fallbackBgClass={guide.bgClass}
                    fallbackLabel={guide.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex flex-col gap-2">
                  <span className="text-label-sm uppercase text-light-primary tabular-nums">
                    0{index + 1} · {guide.topicLabel} · {guide.readTime}
                  </span>
                  <h3 className="font-headline text-headline-sm text-ink">{guide.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {guide.shortDesc}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* =================================================================
          HANDMADE WITH LOVE, CREATED FOR YOU — CLOSING CENTERPIECE BANNER
          ================================================================= */}
      <section className="relative w-full overflow-hidden lm-meadow-bg border-t border-ink/10">
        {/* Soft top wave transitioning smoothly from the Pattern & Care Library */}
        <svg
          aria-hidden="true"
          className="block w-full h-8 sm:h-10 -mt-[1px] pointer-events-none"
          viewBox="0 0 1440 44"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 0 L 1440 0 L 1440 16 C 1180 42, 820 4, 480 28 C 240 42, 90 22, 0 16 Z"
            fill="#FDF9F1"
          />
        </svg>

        <CrochetMotionAccents variant="meadow" />

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
            {/* Delicate spinning crochet blossom emblem */}
            <svg
              aria-hidden="true"
              className="w-11 h-11 animate-spin-whisper opacity-90"
              viewBox="0 0 48 48"
              fill="none"
            >
              <g stroke="#972B19" strokeOpacity="0.35" strokeWidth="1">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <ellipse
                    key={idx}
                    cx="24"
                    cy="11"
                    rx="4.8"
                    ry="8.5"
                    fill={idx % 2 === 0 ? '#F7DCDA' : '#ECE3F6'}
                    transform={`rotate(${idx * 60} 24 24)`}
                  />
                ))}
                <circle cx="24" cy="24" r="5" fill="#F4B942" />
              </g>
            </svg>

            <span className="text-[13px] tracking-[0.06em] font-medium text-light-primary">
              Handmade Crochet Gifting Studio
            </span>

            <h1 className="font-editorial text-[40px] leading-[1.08] sm:text-[56px] lg:text-[64px] font-medium tracking-[-0.03em] text-ink text-balance">
              Handmade{' '}
              <span className="font-editorial-italic font-normal text-light-primary">
                with Love,
              </span>{' '}
              <br className="hidden sm:inline" />
              Created for You
            </h1>

            <p className="font-body text-[17px] sm:text-[19px] text-light-on-surface-variant text-pretty max-w-[54ch] leading-[1.72]">
              Discover beautiful crochet creations, personalized gifts, and thoughtfully crafted
              hampers made for every special occasion.
            </p>

            {/* Decorative stitch-and-blossom divider */}
            <div className="flex items-center justify-center gap-3 w-48 py-1 opacity-70" aria-hidden="true">
              <span className="flex-1 border-t border-dashed border-light-primary/45" />
              <svg className="w-3.5 h-3.5 text-light-primary" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
              </svg>
              <span className="flex-1 border-t border-dashed border-light-primary/45" />
            </div>

            {/* Three Primary Actions */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onGoToCatalogue({ cat: 'all' })}
                className="lm-btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-ink text-light-surface px-7 py-3.5 font-label text-[15px] shadow-[0_12px_24px_-12px_rgba(28,28,23,0.42)] transition-all duration-200 hover:bg-light-primary hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenHamperBuilder}
                className="lm-btn-sheen inline-flex items-center justify-center gap-2 rounded-full border border-ink/12 px-6 py-3.5 font-label text-[15px] text-ink shadow-[0_8px_20px_-14px_rgba(151,43,25,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/25 whitespace-nowrap shrink-0 cursor-pointer"
                style={{ backgroundColor: 'var(--color-blush)' }}
              >
                <Gift className="w-4 h-4" aria-hidden="true" />
                <span>Create Your Own Hamper</span>
              </button>

              <button
                type="button"
                onClick={onOpenStory}
                className="group inline-flex items-center justify-center gap-1.5 px-4 py-3 font-label text-[15px] text-ink border-b border-ink/60 hover:text-light-primary hover:border-light-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Our Story</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </div>

            {/* Quiet Handmade Highlights (unboxed metadata) */}
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] text-light-on-surface-variant pt-3">
              <span>Pastel gift hampers</span>
              <span aria-hidden="true" className="text-light-primary/60">·</span>
              <span>Crochet flowers &amp; plushies</span>
              <span aria-hidden="true" className="text-light-primary/60">·</span>
              <span>Personalized notes included</span>
            </div>
          </div>
        </div>

        {/* Soft bottom wave transitioning smoothly into the footer */}
        <svg
          aria-hidden="true"
          className="block w-full h-8 sm:h-10 -mb-[1px] pointer-events-none"
          viewBox="0 0 1440 44"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 18 C 320 48, 720 0, 1080 30 C 1260 44, 1380 28, 1440 20 L 1440 44 L 0 44 Z"
            fill="#F7F3EB"
          />
        </svg>
      </section>
    </main>
  );
}
