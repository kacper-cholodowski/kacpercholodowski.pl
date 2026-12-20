/**
 * Loader zdjęć dla strony statycznej (Hostido nie ma Node.js, więc Next nie zmniejsza zdjęć w locie).
 * Skrypt scripts/optimize-images.mjs przed każdym buildem robi z public/images/*.jpg|png
 * lżejsze pliki WebP w kilku szerokościach (public/img/<szerokość>/...).
 * Ten loader podaje przeglądarce właściwą wersję – telefon pobiera małe zdjęcie, komputer większe.
 */
export const IMAGE_WIDTHS = [256, 384, 480, 640, 828, 1200, 1920];

export default function imageLoader({ src, width }: { src: string; width: number }) {
  const [path, query] = src.split("?");
  if (!path.startsWith("/images/") || !/\.(jpe?g|png)$/i.test(path)) return src;
  const w = IMAGE_WIDTHS.find((x) => x >= width) ?? IMAGE_WIDTHS[IMAGE_WIDTHS.length - 1];
  const webp = "/img/" + w + path.slice("/images".length).replace(/\.(jpe?g|png)$/i, ".webp");
  return query ? `${webp}?${query}` : webp;
}
