// Creates a staggered book display mockup for the PIDE Books featured card.
// Layout: 6 books arranged in two rows, slightly offset vertically,
// on a light grey background — similar to the reference stacked-books style.
import sharp from 'sharp';
import { mkdir } from 'fs/promises';

await mkdir('public/images/featured', { recursive: true });

// Canvas size (16:9ish for featured card)
const W = 1200, H = 750;
const BG = { r: 240, g: 240, b: 238 }; // warm light grey

// Books to use — these are already 3D mockup images
const books = [
  'public/portfolio/book-design/books-6-900.webp',   // tall portrait
  'public/portfolio/book-design/book-ga-900.webp',   // square
  'public/portfolio/book-design/book3-copya-900.webp',// square
  'public/portfolio/book-design/22-900.webp',        // tall portrait
  'public/portfolio/book-design/ll-900.webp',        // tall portrait
  'public/portfolio/book-design/12-900.webp',        // square
];

// Each book: target height, x position, y position (from top)
// Staggered: back row higher, front row lower — 3 books per row
const layout = [
  // Back row (smaller, higher up)
  { h: 280, x: 30,  y: 60  },
  { h: 300, x: 270, y: 30  },
  { h: 280, x: 530, y: 55  },
  // Front row (larger, lower)
  { h: 360, x: 120, y: 290 },
  { h: 380, x: 380, y: 260 },
  { h: 350, x: 650, y: 285 },
];

const composites = [];

for (let i = 0; i < books.length; i++) {
  const { h, x, y } = layout[i];
  const buf = await sharp(books[i])
    .resize({ height: h })
    .toBuffer();
  composites.push({ input: buf, left: x, top: y });
}

await sharp({ create: { width: W, height: H, channels: 3, background: BG } })
  .composite(composites)
  .jpeg({ quality: 92 })
  .toFile('public/images/featured/pide-books.jpg');

console.log('✓ Created public/images/featured/pide-books.jpg');
