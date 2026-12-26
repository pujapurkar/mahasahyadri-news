export const FALLBACK_IMAGE = '/images/Mahasahyadri.png';

const UPLOAD = '/image/upload/';

/** Cloudinary URL resized to `width` (never enlarged, never cropped). Other URLs are returned unchanged. */
export function imageUrl(src: string, width: number): string {
  if (!src.includes('res.cloudinary.com') || !src.includes(UPLOAD)) return src;
  return src.replace(UPLOAD, `${UPLOAD}f_auto,q_auto:good,c_limit,w_${width}/`);
}

/** srcset so phones, laptops and high-density screens each get a sharp size. */
export function imageSrcSet(src: string, widths: number[]): string | undefined {
  if (imageUrl(src, 1) === src) return undefined;
  return widths.map(w => `${imageUrl(src, w)} ${w}w`).join(', ');
}
