'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { PosterSlide } from '@/lib/nafas/posters';
import { Media } from './shared/sections';

const labels = {
  ms: { slider: 'Poster', previous: 'Poster sebelumnya dalam bulan ini', next: 'Poster seterusnya dalam bulan ini', go: 'Lihat poster' },
  en: { slider: 'Posters', previous: 'Previous poster of this month', next: 'Next poster of this month', go: 'View poster' },
};

export function PosterSlider({ slides, language }: { slides: PosterSlide[]; language: 'ms' | 'en' }) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const text = labels[language];

  function show(index: number) {
    const element = track.current;
    if (!element) return;
    const target = Math.max(0, Math.min(slides.length - 1, index));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollTo({ left: target * element.clientWidth, behavior: reduced ? 'auto' : 'smooth' });
  }
  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); }
  }

  return <div className="poster-slider" role="group" aria-roledescription="carousel" aria-label={text.slider} onKeyDown={onKeyDown}>
    <div className="poster-slider-stage">
      <div ref={track} className="poster-slider-track" tabIndex={0} onScroll={event => setCurrent(Math.round(event.currentTarget.scrollLeft / Math.max(1, event.currentTarget.clientWidth)))}>
        {slides.map((slide, index) => <div key={slide.image} className="poster-slide" aria-hidden={index !== current}><Media src={slide.image} alt={slide.title} className="contain" sizes="(max-width: 767px) 92vw, 600px" /></div>)}
      </div>
      {slides.length > 1 && <>
        <button type="button" className="poster-slider-arrow is-previous" aria-label={text.previous} disabled={current === 0} onClick={() => show(current - 1)}><ArrowLeft /></button>
        <button type="button" className="poster-slider-arrow is-next" aria-label={text.next} disabled={current === slides.length - 1} onClick={() => show(current + 1)}><ArrowRight /></button>
      </>}
    </div>
    {slides.length > 1 && <div className="poster-slider-dots">{slides.map((slide, index) => <button key={slide.image} type="button" aria-label={`${text.go} ${index + 1}`} aria-current={index === current} onClick={() => show(index)} />)}</div>}
  </div>;
}
