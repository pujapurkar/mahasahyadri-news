'use client';
import { useEffect, useRef, useState } from 'react';
import { FALLBACK_IMAGE, imageSrcSet, imageUrl } from '@/lib/images';

// Styles live here, not in globals.css, so a photo can never render without its sizing rules.
const CSS = `
.news-img-frame { position: absolute; inset: 0; overflow: hidden; background: #1b2a35; }
.news-img-backdrop { position: absolute; inset: 0; width: 100%; height: 100%; max-width: none; object-fit: cover; filter: blur(28px) brightness(0.55) saturate(1.2); transform: scale(1.4); }
.news-img-photo { position: absolute; inset: 0; width: 100%; height: 100%; max-width: none; object-fit: contain; }
.news-img-natural { display: block; width: auto; height: auto; max-width: 100%; }
`;

/** Hoisted into <head> once by React, however many photos are on the page. */
export function NewsImageStyles() {
  return <style href="news-image" precedence="medium">{CSS}</style>;
}

const WIDTHS = [320, 480, 640, 960, 1280, 1600, 2000];

interface Props {
  src?: string;
  alt: string;
  /** frame: fills its parent, whole photo visible. natural: keeps the photo's own shape and size. */
  mode?: 'frame' | 'natural';
  /** frame mode: width the image is shown at, in CSS `sizes` syntax. */
  sizes?: string;
  /** natural mode: largest pixel width to load. A single file, because srcset would change the photo's natural size. */
  maxWidth?: number;
  className?: string;
  priority?: boolean;
  /** natural mode: reports the photo's real size once loaded, so a layout can adapt to it. */
  onSize?: (size: { w: number; h: number }) => void;
  onClick?: () => void;
}

/** News photo that is never stretched or cropped. */
export default function NewsImage({ src, alt, mode = 'frame', sizes, maxWidth = 1600, className = '', priority, onSize, onClick }: Props) {
  // Remember which URL failed, so a new src gets a fresh try and a broken fallback cannot loop.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const url = src && src !== failedSrc ? src : FALLBACK_IMAGE;

  const photoRef = useRef<HTMLImageElement>(null);

  // A server-rendered photo can load or fail before React attaches its handlers, so check once on mount.
  useEffect(() => {
    const img = photoRef.current;
    if (img?.complete && img.naturalWidth) onSize?.({ w: img.naturalWidth, h: img.naturalHeight });
    if (src && img?.complete && img.naturalWidth === 0) {
      const probe = new Image();
      probe.onerror = () => setFailedSrc(src);
      probe.src = img.currentSrc || img.src;
    }
  }, [src, onSize]);

  const photo = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={photoRef}
      src={imageUrl(url, mode === 'frame' ? 1280 : maxWidth)}
      srcSet={mode === 'frame' ? imageSrcSet(url, WIDTHS) : undefined}
      sizes={mode === 'frame' ? sizes : undefined}
      alt={alt}
      className={`${mode === 'frame' ? 'news-img-photo' : 'news-img-natural'} ${className}`}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      draggable={false}
      onClick={onClick}
      onContextMenu={e => e.preventDefault()}
      onLoad={e => onSize?.({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
      onError={() => { if (src && url === src) setFailedSrc(src); }}
    />
  );

  if (mode === 'natural') return <><NewsImageStyles />{photo}</>;

  return (
    <div className="news-img-frame">
      <NewsImageStyles />
      {/* Soft fill behind photos whose shape differs from the frame */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={imageUrl(url, 80)} alt="" aria-hidden="true" className="news-img-backdrop" loading="lazy" draggable={false} />
      {photo}
    </div>
  );
}
