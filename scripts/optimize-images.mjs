// Przed buildem: z każdego zdjęcia w public/images robi wersje WebP w kilku szerokościach
// (public/img/<szerokość>/...). Pliki są generowane, nie trzeba ich dodawać do repozytorium.
import { readdirSync, statSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import sharp from "sharp";

const WIDTHS = [256, 384, 480, 640, 828, 1200, 1920]; // takie same jak w src/lib/imageLoader.ts
const SRC = "public/images";
const OUT = "public/img";

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(jpe?g|png)$/i.test(name)) files.push(p);
  }
})(SRC);

let made = 0;
for (const file of files) {
  const rel = relative(SRC, file).replace(/\.(jpe?g|png)$/i, ".webp");
  const mtime = statSync(file).mtimeMs;
  await Promise.all(WIDTHS.map(async (w) => {
    const out = join(OUT, String(w), rel);
    if (existsSync(out) && statSync(out).mtimeMs >= mtime) return;
    mkdirSync(dirname(out), { recursive: true });
    await sharp(file).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 74, effort: 5 }).toFile(out);
    made++;
  }));
}
console.log(`Zdjęcia: ${files.length} plików, wygenerowano ${made} wersji WebP`);
