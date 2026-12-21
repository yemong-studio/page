import { Orbit } from 'lucide-react';

interface FooterProps {
  onOpenLegal: (docId: 'terms' | 'privacy') => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-dark-surface-container-lowest border-t border-dark-outline-variant/40 pt-gutter-2xl pb-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          <div className="md:col-span-5 flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <Orbit className="w-5 h-5 text-accent" strokeWidth={1.8} aria-hidden="true" />
              <span className="font-headline text-title-lg tracking-widest text-dark-on-surface">
                ASTRALIS PLANETARIUM
              </span>
            </div>
            <p className="font-mono text-label-sm text-cosmic-silver tracking-wider">
              "Unveiling the Wonders of the Universe"
            </p>
            <p className="font-body text-body-md text-dark-on-surface-variant max-w-sm text-pretty">
              시공간의 경계를 넘어 인류에게 가장 깊은 우주의 경이로움을 선사하는 프리미엄 천문 복합 문화 공간입니다.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col gap-gutter-xs">
            <h3 className="font-label text-label-lg text-cosmic-silver mb-gutter-xs">
              회사 및 고객센터 안내
            </h3>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              (주)아스트랄리스 스페이스 · 대표자: 강성운
            </p>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              사업자 등록번호: 211-88-90412
            </p>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              서울특별시 중구 남산공원길 105, 아스트랄리스 타워
            </p>
            <p className="font-mono text-label-sm text-accent pt-gutter-xs">
              CS 대표 문의: 1588-0812 · concierge@astralis.kr
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col items-start gap-gutter-xs">
              <h3 className="font-label text-label-lg text-cosmic-silver mb-gutter-xs">
                Quick Links
              </h3>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="font-body text-body-md text-dark-on-surface-variant hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                이용약관
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="font-body text-body-md text-dark-on-surface-variant hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                개인정보처리방침
              </button>
            </div>

            <div className="flex items-center gap-gutter-sm">
              <a
                href="#gallery"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full bg-dark-surface-container border border-dark-outline-variant flex items-center justify-center text-cosmic-silver hover:border-accent hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                </svg>
              </a>
              <a
                href="#gallery"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-dark-surface-container border border-dark-outline-variant flex items-center justify-center text-cosmic-silver hover:border-accent hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2a3.7 3.7 0 0 1-.9 1.4c-.4.4-.8.7-1.4.9-.4.2-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4a3.7 3.7 0 0 1-1.4-.9c-.4-.4-.7-.8-.9-1.4-.2-.4-.3-1-.4-2.2-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.3 2.2-.4 1.3-.1 1.7-.1 4.9-.1Zm0-2.2C8.7 0 8.3 0 7 .1 5.7.2 4.8.4 4 .7c-.8.3-1.5.7-2.2 1.4C1.1 2.8.7 3.5.4 4.3.1 5.1 0 6 0 7.3 0 8.6 0 9 0 12.3s0 3.7.1 5c.1 1.3.3 2.2.6 3 .3.8.7 1.5 1.4 2.2.7.7 1.4 1.1 2.2 1.4.8.3 1.7.5 3 .6 1.3.1 1.7.1 5 .1s3.7 0 5-.1c1.3-.1 2.2-.3 3-.6.8-.3 1.5-.7 2.2-1.4.7-.7 1.1-1.4 1.4-2.2.3-.8.5-1.7.6-3 .1-1.3.1-1.7.1-5s0-3.7-.1-5c-.1-1.3-.3-2.2-.6-3-.3-.8-.7-1.5-1.4-2.2-.7-.7-1.4-1.1-2.2-1.4-.8-.3-1.7-.5-3-.6-1.3-.1-1.7-.1-5-.1Zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4Zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm7.8-10.4a1.4 1.4 0 1 1-2.9 0 1.4 1.4 0 0 1 2.9 0Z" />
                </svg>
              </a>
              <a
                href="#gallery"
                aria-label="X"
                className="w-10 h-10 rounded-full bg-dark-surface-container border border-dark-outline-variant flex items-center justify-center text-cosmic-silver hover:border-accent hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.2 2.25h3.3l-7.2 8.23 8.48 11.27h-6.64l-5.2-6.8-5.95 6.8H1.68l7.7-8.8L1.25 2.25h6.8l4.7 6.21 5.45-6.21Zm-1.16 17.52h1.83L7 4.13H5.04l12 15.64Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-dark-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-mono text-label-sm text-dark-on-surface-variant">
            © 2026 ASTRALIS PLANETARIUM. ALL RIGHTS RESERVED.
          </p>
          <p className="font-mono text-label-sm text-dark-on-surface-variant">
            8K OPTICAL LASER DOME EXPERIENCE
          </p>
        </div>
      </div>
    </footer>
  );
}
