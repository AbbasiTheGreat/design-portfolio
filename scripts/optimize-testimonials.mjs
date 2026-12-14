// Converts client photos for the Testimonials section into square WebP
// portraits (face-aware crop) in public/testimonials/<name>.webp.
//
// Put photos in "<Portfolio references>/Testimonials", named after the client
// (e.g. "Ayesha Khan.jpg"), then run:
//   npm run testimonials -- "<path to Portfolio references folder>"
// The output file name is printed — use it as `photo` in src/content/site.js.

import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const REFS = process.argv[2] ?? 'C:/Users/Farhan Abbasi/Catalyst4ai/Portfolio references';
const SRC = path.join(REFS, 'Testimonials');
const OUT = path.resolve(import.meta.dirname, '../public/testimonials');

const slugify = (s) =>
  s.toLowerCase().replace(/\.[^.]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Hand-picked square crops (in source pixels) for photos where an automatic
// crop could pick up screenshot UI or poster text. Others use a face-aware crop.
const CROPS = {
  'umair-wazir': { left: 72, top: 52, width: 216, height: 216 }, // WhatsApp screenshot: skip "Forwarded" + timestamp
  faisal: { left: 98, top: 100, width: 116, height: 116 }, // event poster: face only, avoid poster text
  'siddiqui-mehdi': { left: 150, top: 10, width: 310, height: 310 },
};

await fs.mkdir(OUT, { recursive: true });
const files = (await fs.readdir(SRC)).filter((f) => /\.(jpe?g|png|webp|heic|tiff?)$/i.test(f));
if (!files.length) console.log(`No photos found in ${SRC}`);

for (const file of files) {
  const slug = slugify(file);
  const out = path.join(OUT, `${slug}.webp`);
  let img = sharp(path.join(SRC, file)).rotate();
  if (CROPS[slug]) img = img.extract(CROPS[slug]);
  await img
    .resize(480, 480, { fit: 'cover', position: 'attention' }) // keeps the face in frame
    .webp({ quality: 84 })
    .toFile(out);
  console.log(`${file}  ->  /testimonials/${path.basename(out)}`);
}
