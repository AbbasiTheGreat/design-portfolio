// Compresses the Motion Graphics videos for the web (720p H.264, fast start)
// and grabs a poster frame for each.
//
// Usage:  npm run videos -- "<path to Portfolio references folder>"

import fs from 'node:fs/promises';
import path from 'node:path';
import { spawn } from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
import sharp from 'sharp';

const REFS = process.argv[2] ?? 'C:/Users/Farhan Abbasi/Catalyst4ai/Portfolio references';
const SRC = path.join(REFS, 'Portfolio-extracted/Portfolio/Motion Graphics');
const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'public/portfolio/motion-graphics');
const MANIFEST = path.join(ROOT, 'src/content/videos.generated.json');

const slugify = (s) =>
  s.toLowerCase().replace(/\.[^.]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const run = (args) =>
  new Promise((resolve, reject) => {
    const p = spawn(ffmpeg, args, { stdio: ['ignore', 'ignore', 'pipe'] });
    let err = '';
    p.stderr.on('data', (d) => (err = (err + d).slice(-2000)));
    p.on('close', (code) => (code === 0 ? resolve() : reject(new Error(err))));
  });

await fs.mkdir(OUT, { recursive: true });
const files = (await fs.readdir(SRC)).filter((f) => /\.(mp4|mov|m4v)$/i.test(f));
const videos = [];

for (const file of files) {
  const slug = slugify(file);
  const input = path.join(SRC, file);
  const video = path.join(OUT, `${slug}.mp4`);
  const posterJpg = path.join(OUT, `${slug}-poster.jpg`);

  await run(['-y', '-i', input, '-vf', "scale='min(1280,iw)':-2", '-c:v', 'libx264', '-preset', 'slow', '-crf', '26',
    '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', video]);
  await run(['-y', '-ss', '3', '-i', video, '-frames:v', '1', '-q:v', '3', posterJpg]);
  const meta = await sharp(posterJpg).webp({ quality: 80 }).toFile(posterJpg.replace(/\.jpg$/, '.webp'));
  await fs.rm(posterJpg);

  const { size } = await fs.stat(video);
  console.log(`${file} -> ${(size / 1e6).toFixed(1)} MB`);
  videos.push({
    id: `motion-graphics-${slug}`,
    category: 'motion-graphics',
    type: 'video',
    src: `/portfolio/motion-graphics/${slug}-poster.webp`,
    video: `/portfolio/motion-graphics/${slug}.mp4`,
    w: meta.width,
    h: meta.height,
  });
}

await fs.writeFile(MANIFEST, JSON.stringify(videos, null, 2));
console.log(`videos manifest: ${videos.length}`);
