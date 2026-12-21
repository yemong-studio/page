import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/astralisData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="faq" className="py-16 md:py-section max-w-4xl mx-auto px-gutter-lg">
      <div className="flex flex-col items-center text-center gap-gutter-xs mb-gutter-xl">
        <span className="font-mono text-label-sm text-accent tracking-widest">VISITOR GUIDE</span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
          자주 묻는 질문 (FAQ)
        </h2>
      </div>

      <div className="flex flex-col gap-gutter-md">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={`rounded-lg bg-dark-surface-container/60 backdrop-blur-md border transition-colors duration-state-change ${
                isOpen ? 'border-accent/60' : 'border-dark-outline-variant'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => toggleItem(item.id)}
                className="w-full flex items-center justify-between gap-gutter-md p-gutter-lg text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
              >
                <span className="font-title text-title-md text-dark-on-surface">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-accent shrink-0 transition-transform duration-surface-enter ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div
                  id={`faq-panel-${item.id}`}
                  className="px-gutter-lg pb-gutter-lg pt-gutter-xs border-t border-dark-outline-variant/30"
                >
                  <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
