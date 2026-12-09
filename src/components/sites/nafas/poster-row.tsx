'use client';

import { useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const phone = '(max-width: 767px)';
function subscribe(onChange: () => void) {
  const query = window.matchMedia(phone);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

// Tablet and desktop page through three posters; phones scroll through every poster in one row.
export function PosterRow({ cards, previousLabel, nextLabel }: { cards: ReactNode[]; previousLabel: string; nextLabel: string }) {
  const grid = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: cards.length < 2 });
  const isPhone = useSyncExternalStore(subscribe, () => window.matchMedia(phone).matches, () => false);

  function move(direction: 1 | -1) {
    const element = grid.current;
    if (!isPhone || !element) { setStart(value => Math.max(0, Math.min(cards.length - 3, value + direction))); return; }
    const [first, second] = Array.from(element.children) as HTMLElement[];
    const step = second ? second.offsetLeft - first.offsetLeft : element.clientWidth;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollBy({ left: direction * step, behavior: reduced ? 'auto' : 'smooth' });
  }

  return <div className="monthly-poster-gallery">
    <button type="button" className="resource-arrow" aria-label={previousLabel} disabled={isPhone ? edge.start : start === 0} onClick={() => move(-1)}><ArrowLeft /></button>
    <div ref={grid} className="monthly-poster-grid" onScroll={event => { const { scrollLeft, scrollWidth, clientWidth } = event.currentTarget; setEdge({ start: scrollLeft < 8, end: scrollLeft + clientWidth > scrollWidth - 8 }); }}>
      {cards.map((card, index) => <div key={index} className="monthly-poster-item" data-paged-out={index < start || index >= start + 3}>{card}</div>)}
    </div>
    <button type="button" className="resource-arrow" aria-label={nextLabel} disabled={isPhone ? edge.end : start >= cards.length - 3} onClick={() => move(1)}><ArrowRight /></button>
  </div>;
}
