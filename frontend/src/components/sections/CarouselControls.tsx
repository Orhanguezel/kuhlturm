'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  locale: string;
  count: number;
  selected: number;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
}

const ARROW =
  'w-9 h-9 shrink-0 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:border-blue-400 hover:text-blue-600 transition-colors';

/** Dar ekranda noktalar sığmaz; yerine "3 / 12" sayacı görünür. */
export function CarouselControls({ locale, count, selected, onPrev, onNext, onSelect }: Props) {
  return (
    <div className="flex items-center gap-4 ml-auto">
      <button onClick={onPrev} aria-label={locale === 'en' ? 'Previous' : 'Zurück'} className={ARROW}>
        <ChevronLeft size={16} />
      </button>
      <span className="text-sm tabular-nums text-slate-500 md:hidden">
        {Math.min(selected + 1, count)} / {count}
      </span>
      <div className="hidden gap-1.5 md:flex">
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            onClick={() => onSelect(i)}
            aria-label={`Slide ${i + 1}`}
            className="inline-flex h-8 w-8 items-center justify-center"
            aria-current={i === selected ? 'true' : undefined}
          >
            <span className={`block h-2 rounded-full transition-all duration-300 ${i === selected ? 'w-6 bg-blue-600' : 'w-2 bg-slate-300'}`} />
          </button>
        ))}
      </div>
      <button onClick={onNext} aria-label={locale === 'en' ? 'Next' : 'Weiter'} className={ARROW}>
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
