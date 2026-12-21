import { useEffect, useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { LOCATION_OPTIONS } from '../data/astralisData';

interface SavedInquiry {
  id: string;
  name: string;
  locationLabel: string;
  submittedAt: string;
}

interface ReservationSectionProps {
  preselectedLocation: string;
  preselectedMessage: string;
  prefillVersion: number;
}

const STORAGE_KEY = 'astralis_last_inquiry';

export function ReservationSection({
  preselectedLocation,
  preselectedMessage,
  prefillVersion,
}: ReservationSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('seoul');
  const [message, setMessage] = useState('');
  const [lastInquiry, setLastInquiry] = useState<SavedInquiry | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedInquiry) : null;
    } catch {
      return null;
    }
  });
  const [justSubmitted, setJustSubmitted] = useState(false);

  useEffect(() => {
    if (prefillVersion === 0) return;
    if (preselectedLocation) setLocation(preselectedLocation);
    if (preselectedMessage) setMessage(preselectedMessage);
    setJustSubmitted(false);
  }, [preselectedLocation, preselectedMessage, prefillVersion]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const locationLabel =
      LOCATION_OPTIONS.find((opt) => opt.value === location)?.label ?? location;
    const inquiry: SavedInquiry = {
      id: `AST-${String(Date.now()).slice(-6)}`,
      name: name.trim(),
      locationLabel,
      submittedAt: new Date().toLocaleDateString('ko-KR'),
    };
    setLastInquiry(inquiry);
    setJustSubmitted(true);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(inquiry));
    } catch {
      // Ignore storage quota errors in restricted browser contexts
    }
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="reservation" className="py-16 md:py-section max-w-4xl mx-auto px-gutter-lg">
      <div className="p-gutter-xl md:p-gutter-2xl rounded-xl bg-dark-surface-container/65 backdrop-blur-md border border-dark-outline-variant shadow-[0_0_40px_rgba(34,211,238,0.08)]">
        <div className="flex flex-col items-center text-center gap-gutter-xs mb-gutter-xl">
          <span className="font-mono text-label-sm text-accent tracking-widest">
            RESERVATION &amp; INQUIRY
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
            관람 예약 및 프라이빗 투어 문의
          </h2>
          <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
            희망하시는 관측소와 일정을 남겨주시면 전담 큐레이터가 빠르게 안내해 드립니다.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <label className="flex flex-col gap-gutter-xs w-full">
              <span className="font-label text-label-lg text-cosmic-silver">이름 (Full Name)</span>
              <input
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="김우주"
                className="w-full px-gutter-md py-gutter-md rounded-md bg-dark-surface-container-lowest/85 border border-dark-outline-variant text-dark-on-surface placeholder:text-dark-on-surface-variant/60 font-body text-body-md transition-colors duration-state-change focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs w-full">
              <span className="font-label text-label-lg text-cosmic-silver">
                연락처 (Phone Number)
              </span>
              <input
                type="tel"
                required
                inputMode="numeric"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="010-1234-5678"
                className="w-full px-gutter-md py-gutter-md rounded-md bg-dark-surface-container-lowest/85 border border-dark-outline-variant text-dark-on-surface placeholder:text-dark-on-surface-variant/60 font-body text-body-md transition-colors duration-state-change focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <label className="flex flex-col gap-gutter-xs w-full">
              <span className="font-label text-label-lg text-cosmic-silver">이메일 (Email)</span>
              <div className="relative flex items-center">
                <Mail
                  className="w-5 h-5 text-dark-on-surface-variant absolute left-gutter-md pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="email"
                  required
                  inputMode="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="astralis@cosmos.kr"
                  className="w-full pl-11 pr-gutter-md py-gutter-md rounded-md bg-dark-surface-container-lowest/85 border border-dark-outline-variant text-dark-on-surface placeholder:text-dark-on-surface-variant/60 font-body text-body-md transition-colors duration-state-change focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                />
              </div>
            </label>

            <label className="flex flex-col gap-gutter-xs w-full">
              <span className="font-label text-label-lg text-cosmic-silver">
                희망 플라네타리움 위치
              </span>
              <select
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                className="w-full px-gutter-md py-gutter-md rounded-md bg-dark-surface-container-lowest/85 border border-dark-outline-variant text-dark-on-surface font-body text-body-md transition-colors duration-state-change focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              >
                {LOCATION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-gutter-xs w-full">
            <span className="font-label text-label-lg text-cosmic-silver">문의/예약 내용</span>
            <textarea
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="희망하시는 프로그램명, 방문 날짜, 인원수 또는 단체 관람 문의 사항을 입력해 주세요."
              className="w-full px-gutter-md py-gutter-md rounded-md bg-dark-surface-container-lowest/85 border border-dark-outline-variant text-dark-on-surface placeholder:text-dark-on-surface-variant/60 font-body text-body-md transition-colors duration-state-change focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
            />
          </label>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-gutter-md pt-gutter-xs">
            {lastInquiry && (
              <p
                role="status"
                className="flex items-center gap-gutter-xs font-body text-body-md text-accent"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {justSubmitted
                    ? `예약 문의(${lastInquiry.id})가 접수되었습니다. 곧 연락드리겠습니다.`
                    : `최근 접수: ${lastInquiry.name}님 · ${lastInquiry.locationLabel} (${lastInquiry.id})`}
                </span>
              </p>
            )}
            <button
              type="submit"
              className="w-full sm:w-auto sm:ml-auto inline-flex items-center justify-center px-gutter-2xl py-gutter-md rounded-full bg-dark-primary-container text-dark-on-primary-container font-label text-label-lg whitespace-nowrap transition-all duration-hover-glow ease-hover-glow hover:shadow-[0_0_28px_rgba(34,211,238,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent active:scale-95"
            >
              신청하기
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
