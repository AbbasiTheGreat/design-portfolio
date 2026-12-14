// Generates premium-looking PLACEHOLDER artwork (SVG) for the hero banner and
// the featured-work cards. Replace the files in public/images/dummy/ (or point
// src/content/*.js at real images) once final visuals are ready.
//
// Usage: node scripts/make-dummies.mjs

import fs from 'node:fs/promises';
import path from 'node:path';

const OUT = path.resolve(import.meta.dirname, '../public/images/dummy');
await fs.mkdir(OUT, { recursive: true });

const grain = (id, opacity = 0.18) => `
  <filter id="${id}" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/>
    <feColorMatrix type="saturate" values="0"/>
    <feComponentTransfer><feFuncA type="linear" slope="${opacity}"/></feComponentTransfer>
  </filter>`;

// ---------- Hero banners (1920x1080) ----------
const heroes = [
  { name: 'hero-1', bg: ['#1B1A17', '#272622'], orbs: [['#89AA48', 1380, 380, 420, 0.55], ['#C9B48A', 1650, 820, 300, 0.35], ['#5F7A2C', 1050, 900, 360, 0.45]] },
  { name: 'hero-2', bg: ['#20231B', '#1B1A17'], orbs: [['#A9C46E', 1500, 300, 360, 0.4], ['#89AA48', 1200, 760, 460, 0.5], ['#E9E1D4', 1720, 960, 220, 0.18]] },
  { name: 'hero-3', bg: ['#272622', '#1B1A17'], orbs: [['#C9B48A', 1300, 420, 440, 0.4], ['#89AA48', 1700, 640, 320, 0.5], ['#34332E', 1000, 860, 380, 0.8]] },
];

for (const h of heroes) {
  const orbs = h.orbs
    .map(([c, x, y, r, o]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`)
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${h.bg[0]}"/><stop offset="1" stop-color="${h.bg[1]}"/></linearGradient>
    <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="120"/></filter>
    ${grain('grain', 0.22)}
  </defs>
  <rect width="1920" height="1080" fill="url(#bg)"/>
  <g filter="url(#blur)">${orbs}</g>
  <g fill="none" stroke="#F4EFE7" stroke-opacity="0.12">
    <circle cx="1380" cy="540" r="330"/>
    <circle cx="1380" cy="540" r="420" stroke-opacity="0.06"/>
    <line x1="1050" y1="540" x2="1710" y2="540" stroke-opacity="0.08"/>
  </g>
  <rect width="1920" height="1080" filter="url(#grain)"/>
</svg>`;
  await fs.writeFile(path.join(OUT, `${h.name}.svg`), svg);
}

// ---------- Featured cards (1200x1500, 4:5) — styled like product shots ----------
const featured = [
  { name: 'featured-1', bg: '#E9E1D4', obj: '#272622', accent: '#89AA48', shape: 'book' },
  { name: 'featured-2', bg: '#2F3A22', obj: '#F4EFE7', accent: '#C9B48A', shape: 'card' },
  { name: 'featured-3', bg: '#C9B48A', obj: '#1B1A17', accent: '#F4EFE7', shape: 'poster' },
  { name: 'featured-4', bg: '#272622', obj: '#89AA48', accent: '#F4EFE7', shape: 'book' },
  { name: 'featured-5', bg: '#D8CDBB', obj: '#5F7A2C', accent: '#F4EFE7', shape: 'poster' },
];

const objects = {
  book: (o, a) => `
    <g filter="url(#shadow)">
      <rect x="330" y="260" width="540" height="760" rx="6" fill="${o}"/>
      <rect x="330" y="260" width="28" height="760" fill="#000" opacity="0.18"/>
    </g>
    <circle cx="600" cy="560" r="130" fill="none" stroke="${a}" stroke-width="2" opacity="0.9"/>
    <circle cx="600" cy="560" r="70" fill="${a}" opacity="0.85"/>
    <rect x="420" y="800" width="300" height="6" fill="${a}" opacity="0.8"/>
    <rect x="420" y="830" width="200" height="6" fill="${a}" opacity="0.4"/>`,
  card: (o, a) => `
    <g filter="url(#shadow)" transform="rotate(-8 600 640)">
      <rect x="300" y="420" width="600" height="360" rx="12" fill="${o}"/>
    </g>
    <g filter="url(#shadow)" transform="rotate(6 640 900)">
      <rect x="360" y="760" width="600" height="360" rx="12" fill="${a}"/>
    </g>
    <circle cx="430" cy="520" r="34" fill="${a}" transform="rotate(-8 600 640)"/>`,
  poster: (o, a) => `
    <g filter="url(#shadow)">
      <rect x="300" y="220" width="600" height="840" fill="${o}"/>
    </g>
    <path d="M300 820 Q600 560 900 760 L900 1060 L300 1060 Z" fill="${a}" opacity="0.9"/>
    <circle cx="700" cy="440" r="90" fill="${a}" opacity="0.9"/>
    <rect x="360" y="300" width="160" height="6" fill="${a}" opacity="0.8"/>`,
};

// Landscape 3:2 canvas (1500x1000); the objects above were drawn on a
// 1200x1500 grid, so they're scaled + centred into the landscape frame.
for (const f of featured) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1500 1000" preserveAspectRatio="xMidYMid slice">
  <defs>
    <radialGradient id="light" cx="0.35" cy="0.25" r="0.9"><stop offset="0" stop-color="#fff" stop-opacity="0.22"/><stop offset="1" stop-color="#000" stop-opacity="0.18"/></radialGradient>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="40" stdDeviation="40" flood-color="#000" flood-opacity="0.35"/></filter>
    ${grain('grain', 0.16)}
  </defs>
  <rect width="1500" height="1000" fill="${f.bg}"/>
  <rect width="1500" height="1000" fill="url(#light)"/>
  <g transform="translate(300 20) scale(0.75)">${objects[f.shape](f.obj, f.accent)}</g>
  <rect width="1500" height="1000" filter="url(#grain)"/>
</svg>`;
  await fs.writeFile(path.join(OUT, `${f.name}.svg`), svg);
}

console.log('dummy artwork written to', OUT);
