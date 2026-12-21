import { useRef, useState } from 'react';
import { OBSERVATORY_SITES, type ObservatorySite } from '../data/astralisData';

interface SitesSectionProps {
  onSelectSiteForReservation: (siteId: ObservatorySite['id']) => void;
}

export function SitesSection({ onSelectSiteForReservation }: SitesSectionProps) {
  const [activeId, setActiveId] = useState<ObservatorySite['id']>('seoul');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeSite = OBSERVATORY_SITES.find((site) => site.id === activeId) ?? OBSERVATORY_SITES[0];

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % OBSERVATORY_SITES.length;
    if (event.key === 'ArrowLeft')
      nextIndex = (index - 1 + OBSERVATORY_SITES.length) % OBSERVATORY_SITES.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = OBSERVATORY_SITES.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      const targetSite = OBSERVATORY_SITES[nextIndex];
      setActiveId(targetSite.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="sites"
      className="py-16 md:py-section bg-light-surface-container-low/50 dark:bg-dark-surface-container-lowest/70 border-y border-light-outline-variant/30 dark:border-dark-outline-variant/30"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg">
        <div className="flex flex-col items-center text-center gap-gutter-sm mb-gutter-xl">
          <span className="font-mono text-label-sm text-accent tracking-widest">
            OBSERVATORY NETWORK
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            전국 플라네타리움 센터 및 관측 범위
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl text-pretty">
            각 도시의 지리적 관측 환경에 특화된 최첨단 돔 시설과 Deep-sky Coverage를 확인하세요.
          </p>
        </div>

        <div className="flex flex-col items-center gap-gutter-xl">
          <div
            role="tablist"
            aria-label="플라네타리움 지점 선택"
            className="inline-flex flex-wrap items-center justify-center gap-gutter-sm p-gutter-xs rounded-full bg-dark-surface-container/70 border border-dark-outline-variant"
          >
            {OBSERVATORY_SITES.map((site, index) => {
              const isSelected = site.id === activeId;
              return (
                <button
                  key={site.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${site.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${site.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveId(site.id)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  className={`px-gutter-lg py-gutter-sm rounded-full font-label text-label-lg whitespace-nowrap transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isSelected
                      ? 'bg-dark-primary-container text-dark-on-primary-container shadow-[0_0_16px_rgba(34,211,238,0.35)]'
                      : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  {site.tabLabel}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`panel-${activeSite.id}`}
            aria-labelledby={`tab-${activeSite.id}`}
            tabIndex={0}
            className="w-full max-w-4xl p-gutter-xl rounded-lg bg-dark-surface-container/60 backdrop-blur-md border border-dark-outline-variant grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="flex flex-col gap-gutter-md">
              <span className="font-mono text-label-sm text-accent">{activeSite.kicker}</span>
              <h3 className="font-headline text-headline-md text-dark-on-surface">
                {activeSite.title}
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                {activeSite.description}
              </p>
              <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-dark-outline-variant/40">
                <div className="font-body text-body-md text-cosmic-silver">
                  위치: {activeSite.address}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs">
                  <span className="font-mono text-label-sm text-accent">{activeSite.domain}</span>
                  <button
                    type="button"
                    onClick={() => onSelectSiteForReservation(activeSite.id)}
                    className="font-label text-label-lg text-cosmic-silver hover:text-accent underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                  >
                    이 관측소 예약 문의
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-gutter-md">
              <div className="p-gutter-md rounded-md bg-dark-surface-container-lowest/80 border border-dark-outline-variant">
                <div className="font-mono text-label-sm text-dark-on-surface-variant">
                  Deep-sky Coverage
                </div>
                <div className="font-title text-title-lg text-accent tabular-nums">
                  {activeSite.coverage}
                </div>
              </div>
              <div className="p-gutter-md rounded-md bg-dark-surface-container-lowest/80 border border-dark-outline-variant">
                <div className="font-mono text-label-sm text-dark-on-surface-variant">
                  돔 직경 / 좌석
                </div>
                <div className="font-title text-title-lg text-dark-on-surface tabular-nums">
                  {activeSite.domeSpec}
                </div>
              </div>
              <div className="p-gutter-md rounded-md bg-dark-surface-container-lowest/80 border border-dark-outline-variant col-span-2">
                <div className="font-mono text-label-sm text-dark-on-surface-variant">주요 시설</div>
                <div className="font-body text-body-md text-cosmic-silver">
                  {activeSite.facilities}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
