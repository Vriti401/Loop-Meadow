import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { CategoryFilter, RouteKey, TopicFilter } from '../data/studioData';

interface HeaderProps {
  route: RouteKey;
  bagCount: number;
  onNavigate: (route: RouteKey, opts?: { cat?: CategoryFilter; topic?: TopicFilter }) => void;
  onOpenSearch: () => void;
  onOpenBag: () => void;
}

export function SiteHeader({ route, bagCount, onNavigate, onOpenSearch, onOpenBag }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { key: RouteKey; label: string; href: string }[] = [
    { key: 'home', label: 'Home', href: '/' },
    { key: 'catalogue', label: 'Catalogue', href: '/catalogue' },
    { key: 'patterns', label: 'Patterns & Care', href: '/patterns' },
    { key: 'blog', label: 'Blog', href: '/blog' },
  ];

  const handleNav = (key: RouteKey, event?: React.MouseEvent<HTMLAnchorElement>) => {
    if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)) {
      return;
    }
    event?.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(key);
  };

  return (
    <>
      {/* Slim Shimmering Announcement Strip */}
      <div className="lm-announcement-bg text-light-surface px-4 sm:px-8 py-2 flex items-center justify-between gap-4 border-b border-ink/20">
        <span className="text-[11px] sm:text-label-sm tracking-[0.06em] uppercase tabular-nums truncate">
          Free cotton storage tote on orders over ₹2,999
        </span>
        <span className="text-[11px] sm:text-label-sm tracking-[0.06em] uppercase hidden sm:inline whitespace-nowrap shrink-0 text-[var(--color-blush)]">
          100% combed cotton &amp; merino · Hand-crocheted
        </span>
      </div>

      {/* Shared Top Navigation Shell with Subtle Motion Accents */}
      <header className="relative bg-light-surface/92 backdrop-blur-md sticky top-0 z-30 border-b border-ink/12">
        {/* Soft animated pastel silk wash behind header bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lm-header-shimmer opacity-75"
        />

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 md:gap-8">
          <a
            href="/"
            onClick={(e) => handleNav('home', e)}
            className="font-editorial text-[24px] sm:text-[26px] leading-none font-semibold tracking-[-0.02em] text-ink whitespace-nowrap shrink-0 text-left cursor-pointer transition-colors hover:text-light-primary"
          >
            Loop &amp; Meadow
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const active = route === item.key;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={(e) => handleNav(item.key, e)}
                  aria-current={active ? 'page' : undefined}
                  className={`lm-nav-link font-label text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer py-0.5 ${
                    active ? 'text-ink' : 'text-light-on-surface-variant hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search crochet catalogue and guides"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface border border-ink/15 shadow-xs hover:bg-[var(--color-blush)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              <Search className="w-[17px] h-[17px]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenBag}
              className="lm-btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-ink text-light-surface px-4 sm:px-5 h-10 font-label text-label-lg shadow-xs transition-all duration-200 hover:bg-light-primary hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-[16px] h-[16px]" aria-hidden="true" />
              <span className="tabular-nums">Bag ({bagCount})</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-ink border border-ink/15 hover:bg-[var(--color-blush)] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Flowing dashed yarn stitch hairline along bottom of header */}
        <svg
          aria-hidden="true"
          className="pointer-events-none block w-full h-[3px] -mb-[1px]"
          viewBox="0 0 1440 3"
          preserveAspectRatio="none"
          fill="none"
        >
          <line
            x1="0"
            y1="1.5"
            x2="1440"
            y2="1.5"
            stroke="url(#lm-header-thread)"
            strokeWidth="1.5"
            strokeDasharray="10 10"
            className="animate-stitch-flow"
          />
          <defs>
            <linearGradient id="lm-header-thread" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D48C87" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#9681BC" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#6C9377" stopOpacity="0.65" />
            </linearGradient>
          </defs>
        </svg>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden relative border-t border-ink/12 bg-light-surface-container-lowest/98 backdrop-blur-md divide-y divide-ink/10 animate-fade-in"
          >
            {navItems.map((item) => {
              const active = route === item.key;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={(e) => handleNav(item.key, e)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full text-left px-5 py-3.5 font-label text-label-lg flex items-center justify-between transition-colors ${
                    active
                      ? 'bg-[var(--color-blush-soft)] text-ink'
                      : 'text-ink hover:bg-light-surface-container-low'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="text-label-sm text-light-primary">Viewing</span>
                  )}
                </a>
              );
            })}
          </nav>
        )}
      </header>
    </>
  );
}

interface FooterProps {
  onNavigate: (
    route: RouteKey,
    opts?: { cat?: CategoryFilter; topic?: TopicFilter }
  ) => void;
  onOpenCustomOrder: () => void;
  onOpenBlogAdmin: () => void;
}

export function SiteFooter({ onNavigate, onOpenCustomOrder, onOpenBlogAdmin }: FooterProps) {
  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-12 pb-20 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2 flex flex-col gap-3">
          <span className="font-display text-headline-md uppercase text-ink">
            Loop &amp; Meadow
          </span>
          <p className="font-body text-body-sm text-light-on-surface-variant max-w-prose">
            Handmade crochet bags, wearables, amigurumi plushies, and home throws crafted in small
            batches with natural fibers.
          </p>
        </div>

        <div className="flex flex-col gap-2 items-start">
          <span className="text-label-sm uppercase text-light-primary mb-1">SHOP</span>
          <a
            href="/catalogue"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigate('catalogue', { cat: 'all' });
            }}
            className="font-body text-body-sm text-ink hover:underline cursor-pointer"
          >
            All Crochet
          </a>
          <a
            href="/catalogue"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigate('catalogue', { cat: 'bags' });
            }}
            className="font-body text-body-sm text-ink hover:underline cursor-pointer"
          >
            Bags &amp; Totes
          </a>
          <a
            href="/catalogue"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigate('catalogue', { cat: 'wearables' });
            }}
            className="font-body text-body-sm text-ink hover:underline cursor-pointer"
          >
            Wearables
          </a>
          <a
            href="/catalogue"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigate('catalogue', { cat: 'amigurumi' });
            }}
            className="font-body text-body-sm text-ink hover:underline cursor-pointer"
          >
            Amigurumi Plush
          </a>
        </div>

        <div className="flex flex-col gap-2 items-start">
          <span className="text-label-sm uppercase text-light-primary mb-1">
            LIBRARY &amp; CARE
          </span>
          <a
            href="/patterns"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigate('patterns', { topic: 'all' });
            }}
            className="font-body text-body-sm text-ink hover:underline cursor-pointer"
          >
            Pattern Library (6)
          </a>
          <a
            href="/patterns"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigate('patterns', { topic: 'care' });
            }}
            className="font-body text-body-sm text-ink hover:underline cursor-pointer"
          >
            Washing &amp; Blocking
          </a>
          <a
            href="/blog"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigate('blog');
            }}
            className="font-body text-body-sm text-ink hover:underline cursor-pointer"
          >
            Crochet Blog
          </a>
          <button
            type="button"
            onClick={onOpenBlogAdmin}
            className="font-body text-body-sm text-ink hover:underline cursor-pointer"
          >
            Manage Blog
          </button>
          <button
            type="button"
            onClick={onOpenCustomOrder}
            className="font-body text-body-sm text-ink hover:underline cursor-pointer"
          >
            Custom Color Orders
          </button>
        </div>
      </div>
    </footer>
  );
}
