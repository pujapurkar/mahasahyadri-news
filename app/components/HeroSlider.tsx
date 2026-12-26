'use client';
import { useState, type CSSProperties } from 'react';
import NewsImage from './NewsImage';
import { FALLBACK_IMAGE, imageUrl } from '@/lib/images';

export interface HeroSlide {
  id: number;
  image?: string;
  title: string;
  excerpt: string;
  category: string;
  time: string;
  author: string;
}

interface Props {
  slides: HeroSlide[];
  current: number;
  language: string;
  onSelect: (index: number) => void;
  onOpen: (id: number) => void;
}

/*
 * The photo sits beside the headline (above it on phones) at its own shape, and the
 * panel takes whatever room is left. So no photo is stretched, cropped or covered by
 * text, and the photo's own colours tint the rest of the slide. Panoramas get the full
 * width with the text below, and small photos are not enlarged until they blur.
 */
const CSS = `
.hero { position: relative; display: grid; width: 100%; margin: 10px 0 16px; border-radius: 16px; overflow: hidden; background: #0d2233; box-shadow: 0 10px 40px rgba(0,0,0,0.2); }
.hero-empty { min-height: 360px; }
.hero-slide { grid-area: 1 / 1; min-width: 0; position: relative; display: flex; flex-direction: column; overflow: hidden; color: #fff; cursor: pointer; opacity: 0; visibility: hidden; transition: opacity 0.6s ease, visibility 0.6s; }
.hero-slide.active { opacity: 1; visibility: visible; }
.hero-tint { position: absolute; inset: 0; width: 100%; height: 100%; max-width: none; object-fit: cover; filter: blur(50px) brightness(0.6) saturate(1.3); transform: scale(1.5); }
.hero-shade { position: absolute; inset: 0; background: linear-gradient(0deg, rgba(9,27,41,0.92) 0%, rgba(9,27,41,0.7) 40%, rgba(9,27,41,0.1) 100%); }
.hero-media { position: relative; width: 100%; aspect-ratio: 10 / 9; display: flex; justify-content: center; }
.hero-media .hero-photo { position: absolute; inset: 0; margin: auto; width: 100%; height: 100%; max-width: min(100%, var(--max-w, 100%)); max-height: min(100%, var(--max-h, 100%)); object-fit: contain; }
.hero-panel { position: relative; flex: 1; display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 16px 16px 40px; }
.hero-category { background: #27A4F3; color: #fff; font-size: 12px; font-weight: 700; line-height: 1.4; padding: 4px 12px; border-radius: 999px; }
.hero-title { font-size: 21px; font-weight: 800; line-height: 1.35; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.hero-excerpt { font-size: 14px; line-height: 1.6; color: rgba(255,255,255,0.85); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.hero-meta { display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 13px; color: rgba(255,255,255,0.75); }
.hero-more { display: none; }
.hero-arrows { position: absolute; top: 0; left: 0; right: 0; aspect-ratio: 10 / 9; padding: 0 8px; display: flex; align-items: center; justify-content: space-between; pointer-events: none; z-index: 2; }
.hero-arrow { pointer-events: auto; width: 38px; height: 38px; border: 1px solid rgba(255,255,255,0.3); border-radius: 50%; background: rgba(9,27,41,0.6); color: #fff; font-size: 16px; line-height: 1; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background 0.2s, color 0.2s; }
.hero-arrow:hover { background: #fff; color: #0d2233; }
.hero-dots { position: absolute; left: 16px; bottom: 16px; display: flex; gap: 6px; z-index: 2; }
.hero-dot { width: 8px; height: 8px; padding: 0; border: none; border-radius: 999px; background: rgba(255,255,255,0.45); cursor: pointer; transition: width 0.3s, background 0.3s; }
.hero-dot.active { width: 26px; background: #fff; }
@media (min-width: 768px) {
  .hero { height: clamp(360px, 38vw, 540px); margin: 20px 0 24px; }
  .hero-slide { flex-direction: row-reverse; height: 100%; }
  .hero-shade { background: linear-gradient(90deg, rgba(9,27,41,0.94) 0%, rgba(9,27,41,0.75) 38%, rgba(9,27,41,0.15) 100%); }
  .hero-media { flex: none; width: auto; height: 100%; aspect-ratio: auto; min-width: 44%; max-width: 64%; }
  .hero-media .hero-photo { position: static; width: auto; }
  .hero-slide.wide { flex-direction: column; }
  .hero-slide.wide .hero-media { flex: 1; min-height: 0; width: 100%; max-width: none; height: auto; }
  .hero-slide.wide .hero-photo { position: absolute; width: 100%; }
  .hero-slide.wide .hero-panel { flex: none; gap: 8px; padding: 18px 36px 80px; }
  .hero-slide.wide .hero-title, .hero-slide.wide .hero-excerpt { -webkit-line-clamp: 1; max-width: none; }
  .hero-slide.wide .hero-more { display: none; }
  .hero-panel { min-width: 0; justify-content: center; gap: 14px; padding: 28px 32px 84px 36px; }
  .hero-title { font-size: clamp(22px, 2.4vw, 36px); line-height: 1.3; -webkit-line-clamp: 4; }
  .hero-excerpt { font-size: 16px; max-width: 560px; -webkit-line-clamp: 3; }
  .hero-more { display: inline-block; font-size: 15px; font-weight: 700; color: #7cc8fb; }
  .hero-slide:hover .hero-more { text-decoration: underline; }
  .hero-arrows { top: auto; right: auto; left: 36px; bottom: 28px; aspect-ratio: auto; padding: 0; gap: 10px; }
  .hero-dots { left: 142px; bottom: 43px; }
}
`;

/** Wider than this, a photo is bigger above the text than beside it. */
const WIDE_RATIO = 2.6;
/** A photo is enlarged at most this much before it would look blurry. */
const MAX_ENLARGE = 1.25;

function Slide({ slide, active, priority, readMore, onOpen }: {
  slide: HeroSlide; active: boolean; priority: boolean; readMore: string; onOpen: (id: number) => void;
}) {
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const wide = size !== null && size.w / size.h > WIDE_RATIO;
  const limits = size
    ? ({ '--max-w': `${Math.round(size.w * MAX_ENLARGE)}px`, '--max-h': `${Math.round(size.h * MAX_ENLARGE)}px` } as CSSProperties)
    : undefined;

  return (
    <div className={`hero-slide ${active ? 'active' : ''} ${wide ? 'wide' : ''}`} onClick={() => onOpen(slide.id)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={imageUrl(slide.image || FALLBACK_IMAGE, 80)} alt="" aria-hidden="true" className="hero-tint" draggable={false} />
      <div className="hero-shade" />
      <div className="hero-media" style={limits}>
        <NewsImage mode="natural" src={slide.image} alt={slide.title} className="hero-photo" priority={priority} onSize={setSize} />
      </div>
      <div className="hero-panel">
        <span className="hero-category">{slide.category}</span>
        <h2 className="hero-title">{slide.title}</h2>
        <p className="hero-excerpt">{slide.excerpt}</p>
        <div className="hero-meta">
          <span>📅 {slide.time}</span>
          <span>👤 {slide.author}</span>
        </div>
        <span className="hero-more">{readMore} →</span>
      </div>
    </div>
  );
}

export default function HeroSlider({ slides, current, language, onSelect, onOpen }: Props) {
  const mr = language === 'mr';
  const count = slides.length;

  return (
    <div className={`hero ${count ? '' : 'hero-empty'}`}>
      <style href="hero-slider" precedence="medium">{CSS}</style>

      {slides.map((s, i) => (
        <Slide key={s.id} slide={s} active={i === current} priority={i === 0} readMore={mr ? 'सविस्तर वाचा' : 'Read full story'} onOpen={onOpen} />
      ))}

      {count > 1 && (
        <>
          <div className="hero-arrows">
            <button type="button" className="hero-arrow" aria-label={mr ? 'मागील बातमी' : 'Previous story'} onClick={() => onSelect((current - 1 + count) % count)}>&#10094;</button>
            <button type="button" className="hero-arrow" aria-label={mr ? 'पुढील बातमी' : 'Next story'} onClick={() => onSelect((current + 1) % count)}>&#10095;</button>
          </div>
          <div className="hero-dots">
            {slides.map((s, i) => (
              <button type="button" key={s.id} className={`hero-dot ${i === current ? 'active' : ''}`} aria-label={`${i + 1} / ${count}`} onClick={() => onSelect(i)} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
