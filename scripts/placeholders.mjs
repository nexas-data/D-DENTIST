// Generează imagini placeholder gri (SVG) cu eticheta dimensiunii în /public/images.
import { writeFileSync, mkdirSync } from 'node:fs';
const slots = [
  ['hero-main', 640, 760], ['hero-badge-avatar-1', 80, 80], ['hero-badge-avatar-2', 80, 80], ['hero-badge-avatar-3', 80, 80],
  ['founder-signature', 96, 96],
  ['about-1', 600, 720], ['about-2', 420, 500],
  ['service-1', 640, 440], ['service-2', 640, 440], ['service-3', 640, 440],
  ['service-4', 640, 440], ['service-5', 640, 440], ['service-6', 640, 440],
  ['team-1', 600, 720], ['team-2', 600, 720], ['team-3', 600, 720],
  ['testimonial-1', 96, 96], ['testimonial-2', 96, 96], ['testimonial-3', 96, 96], ['testimonial-4', 96, 96],
  ['booking', 640, 820],
  ['blog-1', 800, 560], ['blog-2', 800, 560], ['blog-3', 800, 560],
  ['cta-bg', 1600, 720],
];
mkdirSync('public/images', { recursive: true });
for (const [name, w, h] of slots) {
  const fs = Math.max(10, Math.round(Math.min(w, h) / 9));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="#C9CFD2"/><rect x="1" y="1" width="${w - 2}" height="${h - 2}" fill="none" stroke="#B3BABE" stroke-width="2"/><text x="50%" y="50%" fill="#6B757A" font-family="Arial, sans-serif" font-size="${fs}" font-weight="600" text-anchor="middle" dominant-baseline="middle">${w}×${h}</text></svg>`;
  writeFileSync(`public/images/${name}.svg`, svg);
}
console.log(`${slots.length} placeholdere generate`);
