import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/astralisData';
import { CosmicImage } from './CosmicImage';
import { GallerySchematic } from './GallerySchematic';

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        const index = visibleItems.findIndex((item) => item.id === selectedItem.id);
        if (index === -1) return;
        const nextIndex =
          event.key === 'ArrowRight'
            ? (index + 1) % visibleItems.length
            : (index - 1 + visibleItems.length) % visibleItems.length;
        setSelectedItem(visibleItems[nextIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem, visibleItems]);

  const navigateLightbox = (direction: -1 | 1) => {
    if (!selectedItem) return;
    const index = visibleItems.findIndex((item) => item.id === selectedItem.id);
    if (index === -1) return;
    const nextIndex = (index + direction + visibleItems.length) % visibleItems.length;
    setSelectedItem(visibleItems[nextIndex]);
  };

  return (
    <section
      id="gallery"
      className="py-16 md:py-section bg-light-surface-container-low/50 dark:bg-dark-surface-container-lowest/70 border-y border-light-outline-variant/30 dark:border-dark-outline-variant/30"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-sm text-accent tracking-widest">
              COSMIC VISUAL GALLERY
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              아스트랄리스 공간 및 심우주 아카이브
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="갤러리 카테고리 필터"
            className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs rounded-full bg-dark-surface-container/70 border border-dark-outline-variant self-start"
          >
            {GALLERY_FILTERS.map((cat) => {
              const isSelected = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(cat.id)}
                  className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-lg whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isSelected
                      ? 'bg-dark-primary-container text-dark-on-primary-container'
                      : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className="group relative overflow-hidden rounded-lg border border-dark-outline-variant bg-dark-surface-container/60 transition-all duration-hover-glow hover:border-accent/60 hover:shadow-[0_0_24px_rgba(34,211,238,0.2)]"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                className="w-full text-left block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label={`${item.title} 크게 보기`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-dark-surface-container-lowest">
                  {item.schematic ? (
                    <GallerySchematic
                      variant={item.schematic}
                      className="transition-transform duration-hover-glow group-hover:scale-105"
                    />
                  ) : (
                    <CosmicImage
                      src={item.image ?? ''}
                      alt={item.alt}
                      fallbackLabel={item.title}
                      className="w-full h-full object-cover transition-transform duration-hover-glow group-hover:scale-105"
                    />
                  )}
                </div>
                <figcaption className="p-gutter-md flex items-center justify-between gap-gutter-sm">
                  <span className="font-title text-title-md text-dark-on-surface">{item.title}</span>
                  <span className="font-mono text-label-sm text-accent whitespace-nowrap shrink-0">
                    {item.tag}
                  </span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg bg-dark-surface-container-lowest/90 backdrop-blur-md"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-4xl rounded-xl overflow-hidden bg-dark-surface-container border border-dark-outline-variant shadow-[0_0_48px_rgba(0,0,0,0.65)]"
          >
            <div className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md border-b border-dark-outline-variant/60">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-sm text-accent">{selectedItem.tag}</span>
                <h3 className="font-headline text-headline-md text-dark-on-surface">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="닫기"
                onClick={() => setSelectedItem(null)}
                className="w-10 h-10 rounded-full bg-dark-surface-container-lowest border border-dark-outline-variant flex items-center justify-center text-cosmic-silver hover:border-accent hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] bg-dark-surface-container-lowest">
              {selectedItem.schematic ? (
                <GallerySchematic variant={selectedItem.schematic} />
              ) : (
                <CosmicImage
                  src={selectedItem.image ?? ''}
                  alt={selectedItem.alt}
                  fallbackLabel={selectedItem.title}
                  className="w-full h-full object-cover"
                />
              )}
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="이전 사진"
                    onClick={() => navigateLightbox(-1)}
                    className="absolute left-gutter-md top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-dark-surface-container-lowest/80 border border-dark-outline-variant flex items-center justify-center text-cosmic-silver hover:border-accent hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="다음 사진"
                    onClick={() => navigateLightbox(1)}
                    className="absolute right-gutter-md top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-dark-surface-container-lowest/80 border border-dark-outline-variant flex items-center justify-center text-cosmic-silver hover:border-accent hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="px-gutter-lg py-gutter-md border-t border-dark-outline-variant/60">
              <p className="font-body text-body-md text-dark-on-surface-variant">
                {selectedItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
