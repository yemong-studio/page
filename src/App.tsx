import { useState } from 'react';
import { Aperture, AudioLines, CalendarDays, Compass, Sparkles } from 'lucide-react';
import {
  CORE_VALUES,
  HERO_IMAGE,
  HIGHLIGHT_IMAGE,
  HIGHLIGHT_METRICS,
  KEY_METRICS,
  LEGAL_DOCS,
  LINEUP_PROGRAMS,
  type CoreValue,
  type LineupProgram,
  type ObservatorySite,
} from './data/astralisData';
import { CosmicImage } from './components/CosmicImage';
import { DetailModalPortal } from './components/DetailModalPortal';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { ReservationSection } from './components/ReservationSection';
import { SitesSection } from './components/SitesSection';

function CoreValueIcon({ icon }: { icon: CoreValue['icon'] }) {
  if (icon === 'blur_on')
    return <Aperture className="w-6 h-6" strokeWidth={1.8} aria-hidden="true" />;
  if (icon === 'travel_explore')
    return <Compass className="w-6 h-6" strokeWidth={1.8} aria-hidden="true" />;
  return <AudioLines className="w-6 h-6" strokeWidth={1.8} aria-hidden="true" />;
}

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState<LineupProgram | null>(null);
  const [legalDocId, setLegalDocId] = useState<'terms' | 'privacy' | null>(null);
  const [preselectedLocation, setPreselectedLocation] = useState('seoul');
  const [preselectedMessage, setPreselectedMessage] = useState('');
  const [prefillVersion, setPrefillVersion] = useState(0);

  const scrollToReservation = (locationId: string, messageText?: string) => {
    setPreselectedLocation(locationId);
    if (messageText !== undefined) {
      setPreselectedMessage(messageText);
    }
    setPrefillVersion((prev) => prev + 1);
    document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleReserveProgram = (program: LineupProgram, timeSlot: string) => {
    setSelectedProgram(null);
    scrollToReservation(
      preselectedLocation,
      `[${program.title}] ${timeSlot} 회차 관람 예약 문의드립니다.`,
    );
  };

  const handleSelectSite = (siteId: ObservatorySite['id']) => {
    scrollToReservation(siteId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      <Header />

      <main className="flex-1">
        {/* ① Fullscreen Hero Section */}
        <section
          id="hero"
          className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-surface-container-lowest"
        >
          <CosmicImage
            src={HERO_IMAGE}
            alt="제임스 웹 우주 망원경 스타일의 깊은 은하단 배경"
            fallbackLabel="ASTRALIS DEEP FIELD"
            className="absolute inset-0 w-full h-full object-cover opacity-75 scale-105 transition-transform duration-hover-glow"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-surface-container-lowest/75 via-dark-surface-container-lowest/55 to-dark-surface" />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-surface-container-lowest/70 via-transparent to-dark-surface-container-lowest/70" />

          <div className="relative z-10 max-w-5xl mx-auto px-gutter-lg py-section text-center flex flex-col items-center gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container/60 backdrop-blur-md border border-accent/40">
              <Sparkles className="w-4 h-4 text-accent" aria-hidden="true" />
              <span className="font-mono text-label-sm text-cosmic-silver tracking-widest">
                JWST DEEP FIELD · 8K LASER DOME
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance tracking-wide max-w-4xl">
              시공간을 넘어, 우주의 시공간에 빠져들다.
            </h1>

            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty max-w-2xl">
              최첨단 광학 투영 시스템으로 펼쳐지는 초고화질 천문 인터랙티브 익스피리언스
            </p>

            <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
              <a
                href="#reservation"
                className="inline-flex items-center justify-center px-gutter-xl py-gutter-md rounded-full bg-dark-primary-container text-dark-on-primary-container font-label text-label-lg whitespace-nowrap transition-all duration-hover-glow ease-hover-glow hover:shadow-[0_0_28px_rgba(34,211,238,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent active:scale-95"
              >
                플라네타리움으로 들어가기
              </a>

              <a
                href="#highlight"
                className="inline-flex items-center justify-center px-gutter-xl py-gutter-md rounded-full bg-dark-surface-container/50 backdrop-blur-md border border-accent/40 text-cosmic-silver font-label text-label-lg whitespace-nowrap transition-all duration-hover-glow ease-hover-glow hover:border-accent hover:text-dark-primary hover:shadow-[0_0_22px_rgba(34,211,238,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent active:scale-95"
              >
                우주 탐험하기
              </a>
            </div>
          </div>
        </section>

        {/* ② Brand Core Values */}
        <section id="values" className="py-16 md:py-section max-w-7xl mx-auto px-gutter-lg">
          <div className="flex flex-col items-center text-center gap-gutter-sm mb-gutter-2xl">
            <span className="font-mono text-label-sm text-accent tracking-widest">
              CORE EXPERIENCE
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              우주를 마주하는 가장 완벽한 감각
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl text-pretty">
              정밀 광학 기술과 입체 음향이 결합하여 지구 위에서 가장 깊은 심우주 몰입을 완성합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {CORE_VALUES.map((val) => (
              <article
                key={val.id}
                className="h-full flex flex-col gap-gutter-md p-gutter-xl rounded-lg bg-light-surface-container/80 dark:bg-dark-surface-container/60 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant transition-all duration-hover-glow ease-hover-glow hover:border-accent/60 hover:shadow-[0_0_28px_rgba(34,211,238,0.18)]"
              >
                <header className="flex flex-col gap-gutter-xs">
                  <div className="w-12 h-12 rounded-md bg-dark-primary-container/15 border border-accent/40 flex items-center justify-center text-accent mb-gutter-xs shadow-[0_0_16px_rgba(34,211,238,0.2)]">
                    <CoreValueIcon icon={val.icon} />
                  </div>
                  <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    {val.title}
                  </h3>
                  <p className="font-mono text-label-sm text-accent">{val.subtitle}</p>
                </header>
                <div>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {val.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ③ Planetarium Content Lineup */}
        <section
          id="lineup"
          className="py-16 md:py-section bg-light-surface-container-low/50 dark:bg-dark-surface-container-lowest/70 border-y border-light-outline-variant/30 dark:border-dark-outline-variant/30"
        >
          <div className="max-w-7xl mx-auto px-gutter-lg">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-2xl">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-sm text-accent tracking-widest">
                  CURATED PROGRAMS
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  플라네타리움 콘텐츠 라인업
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md text-pretty">
                계절과 천문 이벤트에 맞춰 큐레이션된 4대 시그니처 돔 프로그램을 경험하세요.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              {LINEUP_PROGRAMS.map((program) => (
                <article
                  key={program.id}
                  className="h-full flex flex-col justify-between overflow-hidden rounded-lg bg-light-surface-container/80 dark:bg-dark-surface-container/60 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant transition-all duration-hover-glow ease-hover-glow hover:border-accent/60 hover:shadow-[0_0_28px_rgba(34,211,238,0.2)]"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(program)}
                    className="h-full flex flex-col justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <div className="w-full">
                      <div className="aspect-[4/3] overflow-hidden bg-dark-surface-container-lowest">
                        <CosmicImage
                          src={program.image}
                          alt={program.alt}
                          fallbackLabel={program.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                        <header className="flex flex-col gap-gutter-xs">
                          <span className="font-mono text-label-sm text-accent">
                            {program.kicker}
                          </span>
                          <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                            {program.title}
                          </h3>
                        </header>
                        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                          {program.description}
                        </p>
                      </div>
                    </div>
                    <footer className="w-full px-gutter-lg py-gutter-md border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          Distance
                        </span>
                        <span className="font-mono text-label-sm text-cosmic-silver tabular-nums">
                          {program.distance}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          Scale / Mode
                        </span>
                        <span className="font-mono text-label-sm text-accent">{program.mode}</span>
                      </div>
                    </footer>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ④ Explore Deep Space Highlight */}
        <section id="highlight" className="py-16 md:py-section max-w-7xl mx-auto px-gutter-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-xl overflow-hidden border border-accent/40 shadow-[0_0_40px_rgba(34,211,238,0.16)] bg-dark-surface-container-lowest">
                <CosmicImage
                  src={HIGHLIGHT_IMAGE}
                  alt="제임스 웹 최신 관측 데이터를 실시간 시각화하는 인터랙티브 돔"
                  fallbackLabel="JWST INTERACTIVE DOME"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-label-sm text-accent tracking-widest">
                  NEXT-GEN INTERACTIVE DOME
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  제임스 웹 실시간 데이터로 여는 심우주 돔 시뮬레이션
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  차세대 인터랙티브 돔 기술은 제임스 웹 우주 망원경(JWST)이 전송하는 적외선 스펙트럼과
                  최신 천체 카탈로그를 실시간으로 렌더링합니다. 관객의 시선과 음향에 반응하는 360도
                  돔 속에서 인류가 도달한 가장 먼 우주의 순간을 직접 목격하세요.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-gutter-md">
                {HIGHLIGHT_METRICS.map((metric) => (
                  <div
                    key={metric.value}
                    className="p-gutter-md rounded-md bg-dark-surface-container/60 border border-dark-outline-variant"
                  >
                    <div className="font-mono text-title-lg text-accent tabular-nums">
                      {metric.value}
                    </div>
                    <div className="font-body text-body-md text-dark-on-surface-variant">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <a
                  href="#reservation"
                  className="inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-dark-surface-container/70 backdrop-blur-md border border-accent/50 text-dark-primary font-label text-label-lg whitespace-nowrap transition-all duration-hover-glow ease-hover-glow hover:border-accent hover:shadow-[0_0_24px_rgba(34,211,238,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <CalendarDays className="w-5 h-5" aria-hidden="true" />
                  <span>실시간 관측 스케줄 확인</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ⑤ Planetarium Sites & Coverage */}
        <SitesSection onSelectSiteForReservation={handleSelectSite} />

        {/* ⑥ Key Metrics Section */}
        <section id="metrics" className="py-16 md:py-section max-w-7xl mx-auto px-gutter-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {KEY_METRICS.map((metric) => (
              <div
                key={metric.subtitle}
                className="p-gutter-xl rounded-lg bg-dark-surface-container/50 backdrop-blur-md border border-dark-outline-variant flex flex-col gap-gutter-xs text-center transition-all duration-hover-glow hover:border-accent/60 hover:shadow-[0_0_24px_rgba(34,211,238,0.18)]"
              >
                <div className="font-display text-display-md-mobile md:text-display-md text-accent tabular-nums">
                  {metric.value}
                </div>
                <div className="font-title text-title-md text-dark-on-surface">{metric.title}</div>
                <div className="font-mono text-label-sm text-dark-on-surface-variant">
                  {metric.subtitle}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ⑦ Cosmic Visual Gallery */}
        <GallerySection />

        {/* ⑧ Reservation & Inquiry Form */}
        <ReservationSection
          preselectedLocation={preselectedLocation}
          preselectedMessage={preselectedMessage}
          prefillVersion={prefillVersion}
        />

        {/* ⑨ FAQ Accordion */}
        <FaqSection />
      </main>

      {/* ⑩ Footer */}
      <Footer onOpenLegal={setLegalDocId} />

      <DetailModalPortal
        program={selectedProgram}
        onCloseProgram={() => setSelectedProgram(null)}
        onReserveProgram={handleReserveProgram}
        legalDoc={legalDocId ? LEGAL_DOCS[legalDocId] : null}
        onCloseLegal={() => setLegalDocId(null)}
      />
    </div>
  );
}
