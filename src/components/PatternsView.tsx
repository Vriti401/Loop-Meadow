import { Bookmark } from 'lucide-react';
import { GUIDES, STUDIO_IMAGES, TopicFilter } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface PatternsViewProps {
  topicFilter: TopicFilter;
  savedGuideIds: number[];
  onChangeTopic: (topic: TopicFilter) => void;
  onOpenGuide: (guideId: number) => void;
  onToggleSaveGuide: (guideId: number) => void;
}

const TOPIC_CHIPS: { key: TopicFilter; label: string; hoverClass: string }[] = [
  { key: 'all', label: `All Guides (${GUIDES.length})`, hoverClass: 'hover:bg-butter' },
  { key: 'pattern', label: 'Beginner Patterns', hoverClass: 'hover:bg-butter' },
  { key: 'stitch', label: 'Stitch Library', hoverClass: 'hover:bg-marigold' },
  { key: 'care', label: 'Care & Washing', hoverClass: 'hover:bg-periwinkle' },
];

export function PatternsView({
  topicFilter,
  savedGuideIds,
  onChangeTopic,
  onOpenGuide,
  onToggleSaveGuide,
}: PatternsViewProps) {
  const filtered = GUIDES.filter((g) => topicFilter === 'all' || g.topic === topicFilter);
  const featured = GUIDES[0];

  return (
    <main className="flex-1">
      {/* Library Masthead & Topic Filter Bar */}
      <section className="bg-sage border-b border-light-outline-variant">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-label-sm uppercase text-ink block mb-2">
                STUDIO PATTERN &amp; CARE LIBRARY
              </span>
              <h1 className="font-display text-display-md-mobile md:text-display-md text-ink">
                Patterns, Stitches &amp; Care
              </h1>
            </div>
            <span className="text-label-sm uppercase text-ink tabular-nums">
              SHOWING {filtered.length} OF {GUIDES.length} GUIDES
              {savedGuideIds.length > 0 ? ` · ${savedGuideIds.length} SAVED` : ''}
            </span>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter library by topic"
          >
            {TOPIC_CHIPS.map((chip) => {
              const active = topicFilter === chip.key;
              return (
                <button
                  key={chip.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeTopic(chip.key)}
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
        </div>
      </section>

      {/* Lead Featured Guide Split */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-light-outline-variant bg-light-surface-container-lowest items-stretch">
          <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-light-outline-variant overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[340px]">
            <StudioImage
              src={STUDIO_IMAGES.studioYarn}
              alt="Crochet hooks and cotton yarn skeins on sunlit studio workbench"
              fallbackBgClass="bg-light-surface-container-low"
              fallbackLabel={featured.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-8 flex flex-col justify-between gap-6 bg-butter">
            <div>
              <span className="text-label-sm uppercase text-light-primary block mb-2 tabular-nums">
                FEATURED GUIDE · {featured.topicLabel} · {featured.readTime}
              </span>
              <h2 className="font-headline text-headline-lg text-ink mb-4 text-balance">
                {featured.title}
              </h2>
              <p className="font-body text-body-md text-ink text-pretty">
                Whether you are picking up a 4mm hook for the first time or branching into lacy
                granny squares, visual stitch diagrams make round-by-round shaping effortless.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-light-outline-variant">
              <span className="text-label-sm uppercase text-ink">
                US TERMINOLOGY · HOOK 3.5–5.0MM
              </span>
              <button
                type="button"
                onClick={() => onOpenGuide(featured.id)}
                className="bg-light-primary text-light-on-primary border border-light-outline-variant px-5 py-2.5 font-label text-label-lg hover:bg-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Open Guide
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6-Card Pattern & Care Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filtered.map((guide) => {
            const isSaved = savedGuideIds.includes(guide.id);
            return (
              <article
                key={guide.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between h-full transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onOpenGuide(guide.id)}
                    className={`aspect-[4/3] w-full border-b border-light-outline-variant overflow-hidden block cursor-pointer group ${guide.bgClass}`}
                    aria-label={`Read ${guide.title}`}
                  >
                    <StudioImage
                      src={guide.image}
                      alt={guide.imageAlt}
                      fallbackBgClass={guide.bgClass}
                      fallbackLabel={guide.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>
                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-label-sm uppercase text-light-primary tabular-nums">
                        {guide.code} · {guide.topicLabel} · {guide.readTime}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleSaveGuide(guide.id)}
                        aria-label={isSaved ? 'Remove bookmark' : 'Save guide'}
                        aria-pressed={isSaved}
                        className={`p-1 -m-1 transition-colors cursor-pointer ${
                          isSaved
                            ? 'text-light-primary'
                            : 'text-light-on-surface-variant hover:text-ink'
                        }`}
                      >
                        <Bookmark
                          className="w-4 h-4"
                          fill={isSaved ? 'currentColor' : 'none'}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    <h3 className="font-headline text-headline-md text-ink">
                      <button
                        type="button"
                        onClick={() => onOpenGuide(guide.id)}
                        className="text-left hover:text-light-primary transition-colors cursor-pointer"
                      >
                        {guide.title}
                      </button>
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {guide.shortDesc}
                    </p>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-light-outline-variant flex items-center justify-between gap-2">
                  <span className="text-label-sm text-light-on-surface-variant uppercase">
                    {guide.level}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenGuide(guide.id)}
                    className="font-label text-label-lg text-light-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Open Guide →
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
