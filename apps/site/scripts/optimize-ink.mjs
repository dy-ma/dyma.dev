// Run with Node from apps/site when the rack render or Jev recordings change.
// The generated images are checked in. Only poster extraction needs ffmpeg.
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const rack = sharp('public/models/homelab.webp');
for (const width of [480, 800, 1080, 1440]) {
  await rack.clone().resize(width).avif({ quality: 62 }).toFile(`public/models/homelab-${width}.avif`);
}

const videos = 'public/videos/jev-world';
const frame = execFileSync('ffmpeg', [
  '-v', 'error', '-i', `${videos}/jev-world-visualizer.mp4`,
  '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', '-',
], { maxBuffer: 4 * 1024 * 1024 });
await sharp(frame).webp({ quality: 86 }).toFile(`${videos}/visualizer.webp`);
await sharp('assets/images/jev-world-hero.png').resize(1200).webp({ quality: 86 }).toFile(`${videos}/hero.webp`);
