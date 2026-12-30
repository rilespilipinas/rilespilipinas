// The photo files under photos/, by the path the data uses (e.g. "nscr/angeles.jpg").
// The build makes the sizes each page needs from these, so the "-small" copies are not used here.
const files = import.meta.glob(['/photos/**/*.{jpg,png}', '!/photos/**/*-small.*'], { eager: true, import: 'default' });
const byPath = {};
for (const k of Object.keys(files)) byPath[k.replace(/^\/photos\//, '')] = files[k];

export function photoFile(p) {
  const f = p && byPath[p.file];
  if (p && !f) throw new Error('Photo file not found: photos/' + p.file);
  return f || null;
}

// How the photos are saved as AVIF. The page and the large view share it, so they share files too.
// Quality 60 looks like Astro's normal WebP and is about a quarter smaller.
export const AVIF = { format: 'avif', quality: 60 };

// The sizes text for a photo that fills a box, so the browser can pick the smallest file that is sharp enough.
// box is the box's width divided by its height. phone (a CSS length) and desk (in px) are its width up to 860px and above.
// A photo wider than its box is scaled up to fill the height, so it needs a larger file.
export function photoSizes(file, box, phone, desk) {
  const k = Math.max(1, file.width / file.height / box);
  return `(max-width: 860px) calc((${phone}) * ${+k.toFixed(3)}), ${Math.ceil(desk * k)}px`;
}
