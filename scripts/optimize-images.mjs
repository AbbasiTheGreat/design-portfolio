// Converts the raw design assets into web-ready WebP files and writes a
// manifest the site reads (src/content/portfolio.generated.json).
//
// Usage:  npm run images -- "<path to Portfolio references folder>"
// Re-run whenever the source portfolio changes; outputs are overwritten.

import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const REFS = process.argv[2] ?? 'C:/Users/Farhan Abbasi/Catalyst4ai/Portfolio references';
const PORTFOLIO_SRC = path.join(REFS, 'Portfolio-extracted/Portfolio');
const RESOURCES = path.join(
  REFS,
  'wetransfer_designvission-website-resources_2026-12-13_2347/DesignVission-Website-Resources',
);

const ROOT = path.resolve(import.meta.dirname, '..');
const PUBLIC = path.join(ROOT, 'public');
const MANIFEST = path.join(ROOT, 'src/content/portfolio.generated.json');

// Source folder -> category shown on the site. Order here = filter-tab order.
const CATEGORIES = [
  { dir: 'BOOK DESIGN', name: 'Book Design', slug: 'book-design' },
  { dir: 'Brand Design', name: 'Brand Design', slug: 'brand-design' },
  { dir: 'Digital Art', name: 'Digital Art', slug: 'digital-art' },
  { dir: 'City Tourist Maps', name: 'Illustrated Maps', slug: 'illustrated-maps' },
  { dir: 'SOCIAL MEDIA POSTS', name: 'Social Media', slug: 'social-media' },
  { dir: 'UN WORK', name: 'UNICEF', slug: 'unicef', extraDirs: ['JPEGs'] },
];

// Source files that are phone screenshots of the artwork: crop to the artwork
// only (no status bar, file name or buttons). Keyed "<category slug>/<file slug>".
const CROPS = {
  'unicef/img-20191021-wa0011': { left: 0, top: 222, width: 591, height: 836 }, // Theme 1 title (front)
  'unicef/img-20191021-wa0012': { left: 0, top: 222, width: 591, height: 836 }, // Theme 1 back
};

const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.tif', '.tiff', '.webp']);
const SIZES = { thumb: 900, large: 2000 };

const slugify = (s) =>
  s.toLowerCase().replace(/\.[^.]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function listImages(dir) {
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    return entries
      .filter((e) => e.isFile() && IMAGE_EXT.has(path.extname(e.name).toLowerCase()))
      .map((e) => path.join(dir, e.name))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  } catch {
    return [];
  }
}

async function toWebp(input, output, width, opts = {}) {
  await fs.mkdir(path.dirname(output), { recursive: true });
  const img = sharp(input, { limitInputPixels: false }).rotate();
  if (opts.extract) img.extract(opts.extract);
  const resized = opts.cover
    ? img.resize(opts.cover.w, opts.cover.h, { fit: 'cover', position: opts.position ?? 'attention' })
    : img.resize({ width, withoutEnlargement: true });
  const info = await resized.webp({ quality: opts.quality ?? 80, effort: 5 }).toFile(output);
  return { w: info.width, h: info.height };
}

async function buildPortfolio() {
  const items = [];
  for (const cat of CATEGORIES) {
    const dirs = [path.join(PORTFOLIO_SRC, cat.dir), ...(cat.extraDirs ?? []).map((d) => path.join(PORTFOLIO_SRC, cat.dir, d))];
    const files = (await Promise.all(dirs.map(listImages))).flat();
    const seen = new Set();
    for (const file of files) {
      let slug = slugify(path.basename(file));
      while (seen.has(slug)) slug += '-b';
      seen.add(slug);
      const base = `/portfolio/${cat.slug}/${slug}`;
      try {
        const extract = CROPS[`${cat.slug}/${slug}`];
        const thumb = await toWebp(file, path.join(PUBLIC, `${base}-900.webp`), SIZES.thumb, { extract });
        await toWebp(file, path.join(PUBLIC, `${base}-2000.webp`), SIZES.large, { quality: 82, extract });
        items.push({ id: `${cat.slug}-${slug}`, category: cat.slug, src: `${base}-900.webp`, full: `${base}-2000.webp`, w: thumb.w, h: thumb.h });
        process.stdout.write('.');
      } catch (err) {
        console.warn(`\n  skipped ${file}: ${err.message}`);
      }
    }
    console.log(` ${cat.name}`);
  }
  return items;
}

async function buildTeam() {
  const dir = path.join(RESOURCES, 'Team Members');
  for (const file of await listImages(dir)) {
    const slug = slugify(path.basename(file));
    await toWebp(file, path.join(PUBLIC, `team/${slug}.webp`), null, {
      cover: { w: 960, h: 1200 },
      position: 'north', // keep heads in frame
      quality: 82,
    });
  }
  console.log('team photos done');
}

// Wordmark comes as charcoal letters + green dots. Make an ivory version for
// dark backgrounds by recolouring only the dark (non-green) pixels.
async function buildLogos() {
  const dir = path.join(RESOURCES, 'DesignVissionLogo');
  const out = path.join(PUBLIC, 'brand');
  await fs.mkdir(out, { recursive: true });

  const wordmark = path.join(dir, 'DesignVissionLogo-2.png');
  const mark = path.join(dir, 'DesignVissionLogo-1.png');
  await sharp(wordmark).trim().png().toFile(path.join(out, 'wordmark-dark.png'));

  const { data, info } = await sharp(wordmark).trim().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const isGreen = g > r + 25 && g > b + 25;
    if (!isGreen) { data[i] = 0xf4; data[i + 1] = 0xef; data[i + 2] = 0xe7; }
  }
  await sharp(data, { raw: info }).png().toFile(path.join(out, 'wordmark-light.png'));

  await sharp(mark).trim().png().toFile(path.join(out, 'mark.png'));
  await sharp(mark).trim().resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(path.join(PUBLIC, 'favicon.png'));
  await sharp(mark).trim().resize(180, 180, { fit: 'contain', background: '#272622' }).flatten({ background: '#272622' }).png().toFile(path.join(PUBLIC, 'apple-touch-icon.png'));
  console.log('logos done');
}

const items = await buildPortfolio();
await fs.writeFile(MANIFEST, JSON.stringify({ categories: CATEGORIES.map(({ name, slug }) => ({ name, slug })), items }, null, 2));
console.log(`manifest: ${items.length} images`);
await buildTeam();
await buildLogos();
