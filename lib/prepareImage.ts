/** Longest side kept on upload. The site never shows a photo larger than this. */
const MAX_SIDE = 2400;
/** Files this small that already fit are uploaded untouched. */
const KEEP_BYTES = 1024 * 1024;

export interface PreparedImage {
  file: File;
  /** Original size in pixels; null when the browser cannot open the format (e.g. HEIC in Chrome). */
  size: { w: number; h: number } | null;
}

/** Shrinks a photo of any size in the browser, so the admin never has to compress it by hand. */
export async function prepareImage(file: File): Promise<PreparedImage> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    return { file, size: null };
  }

  const size = { w: bitmap.width, h: bitmap.height };
  const scale = Math.min(1, MAX_SIDE / Math.max(size.w, size.h));
  // Redrawing would freeze an animated GIF.
  if (file.type === 'image/gif' || (scale === 1 && file.size <= KEEP_BYTES)) return { file, size };

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(size.w * scale);
  canvas.height = Math.round(size.h * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) return { file, size };
  ctx.imageSmoothingQuality = 'high';
  ctx.fillStyle = '#fff'; // JPEG has no transparency
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const blob = await new Promise<Blob | null>(done => canvas.toBlob(done, 'image/jpeg', 0.88));
  if (!blob || blob.size >= file.size) return { file, size };
  return { file: new File([blob], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' }), size };
}

/** A tip for photos no layout can rescue: too small to be sharp, or an extreme shape. */
export function imageTip({ file, size }: PreparedImage, language: string): string | null {
  const mr = language === 'mr';
  if (!size) return mr ? `${file.name}: प्रिव्ह्यू दिसणार नाही. शक्य असल्यास JPG किंवा PNG वापरा.` : `${file.name}: no preview available. Use JPG or PNG if you can.`;
  const { w, h } = size;
  if (Math.max(w, h) < 1000) return mr ? `${file.name}: फोटो लहान आहे (${w}×${h}), त्यामुळे धूसर दिसू शकतो. शक्य असल्यास मूळ मोठा फोटो वापरा.` : `${file.name}: this photo is small (${w}×${h}) and may look soft. Use the larger original if you can.`;
  if (w / h > 3) return mr ? `${file.name}: फोटो खूप रुंद आहे, त्यामुळे बारीक पट्टीसारखा दिसेल.` : `${file.name}: this photo is very wide and will show as a thin strip.`;
  if (w / h < 0.4) return mr ? `${file.name}: फोटो खूप उंच आहे, त्यामुळे अरुंद दिसेल.` : `${file.name}: this photo is very tall and will look narrow.`;
  return null;
}
