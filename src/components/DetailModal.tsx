import { useEffect } from 'react';
import { Clock, X } from 'lucide-react';
import type { LegalDoc, LineupProgram } from '../data/astralisData';
import { CosmicImage } from './CosmicImage';

interface ProgramModalProps {
  program: LineupProgram | null;
  onClose: () => void;
  onReserve: (program: LineupProgram, timeSlot: string) => void;
}

export function ProgramModal({ program, onClose, onReserve }: ProgramModalProps) {
  useEffect(() => {
    if (!program) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={program.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg bg-dark-surface-container-lowest/90 backdrop-blur-md"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-2xl rounded-xl overflow-hidden bg-dark-surface-container border border-dark-outline-variant shadow-[0_0_48px_rgba(0,0,0,0.65)]"
      >
        <div className="relative aspect-[16/9] bg-dark-surface-container-lowest">
          <CosmicImage
            src={program.image}
            alt={program.alt}
            fallbackLabel={program.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-surface-container via-transparent to-dark-surface-container-lowest/40" />
          <button
            type="button"
            aria-label="닫기"
            onClick={onClose}
            className="absolute top-gutter-md right-gutter-md w-10 h-10 rounded-full bg-dark-surface-container-lowest/80 border border-dark-outline-variant flex items-center justify-center text-cosmic-silver hover:border-accent hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-gutter-xl flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-sm text-accent">{program.kicker}</span>
            <h3 className="font-headline text-headline-md text-dark-on-surface">
              {program.title}
            </h3>
          </div>

          <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
            {program.detailSummary}
          </p>

          <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-sm border-t border-dark-outline-variant/40 text-body-md text-cosmic-silver">
            <span className="font-mono text-label-sm">Distance: {program.distance}</span>
            <span className="font-mono text-label-sm text-accent">{program.mode}</span>
            <span className="inline-flex items-center gap-gutter-xs font-body text-body-md text-dark-on-surface-variant">
              <Clock className="w-4 h-4 text-accent" aria-hidden="true" />
              {program.duration}
            </span>
          </div>

          <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
            <span className="font-label text-label-lg text-cosmic-silver">일일 상영 회차 선택</span>
            <div className="flex flex-wrap gap-gutter-sm">
              {program.schedule.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => onReserve(program, slot)}
                  className="px-gutter-lg py-gutter-sm rounded-full bg-dark-surface-container-lowest border border-accent/50 font-mono text-label-sm text-accent hover:bg-dark-primary-container hover:text-dark-on-primary-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {slot} 회차 예약 문의
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface LegalModalProps {
  doc: LegalDoc | null;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [doc, onClose]);

  if (!doc) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg bg-dark-surface-container-lowest/90 backdrop-blur-md"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-xl rounded-xl overflow-hidden bg-dark-surface-container border border-dark-outline-variant shadow-[0_0_48px_rgba(0,0,0,0.65)]"
      >
        <div className="flex items-center justify-between gap-gutter-md px-gutter-xl py-gutter-lg border-b border-dark-outline-variant/60">
          <div>
            <h3 className="font-headline text-headline-md text-dark-on-surface">{doc.title}</h3>
            <p className="font-mono text-label-sm text-dark-on-surface-variant">
              시행일: {doc.updatedAt}
            </p>
          </div>
          <button
            type="button"
            aria-label="닫기"
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-dark-surface-container-lowest border border-dark-outline-variant flex items-center justify-center text-cosmic-silver hover:border-accent hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-gutter-xl flex flex-col gap-gutter-lg max-h-[65vh] overflow-y-auto">
          {doc.sections.map((section) => (
            <div key={section.heading} className="flex flex-col gap-gutter-xs">
              <h4 className="font-title text-title-md text-accent">{section.heading}</h4>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
