// Generează imagini placeholder gri (SVG) cu eticheta dimensiunii în /public/images,
// cu aceleași nume (fără extensie) și proporții ca sloturile din șablonul de referință.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
const slots = [
  ['hero/home-marquee/01', 600, 500], ['hero/home-marquee/02', 600, 500], ['hero/home-marquee/03', 600, 500], ['hero/home-marquee/04', 600, 500],
  ['team/dr-james', 600, 800], ['team/dr-emily', 600, 800], ['team/dr-sophia', 600, 800],
  ['clinic/white-tablet-computer', 800, 600], ['clinic/checking-woman-teeth', 800, 600],
  ['clinic/dental-tool', 600, 900], ['clinic/video-thumbnail', 1600, 900],
  ['clinic/dentist-checking', 800, 900], ['clinic/faq-image', 800, 1000],
  ['testimonials/sarah', 112, 112], ['testimonials/michael', 112, 112], ['testimonials/emily', 112, 112], ['testimonials/david', 112, 112],
  ['comparisons/compare-before', 1600, 900], ['comparisons/compare-after', 1600, 900],
  ['blog/healthy-teeth', 800, 500], ['blog/dental-implants', 800, 500], ['blog/pediatric-dentistry', 800, 500],
];
const logos = ['wellix', 'nuvia', 'wellora', 'oralis', 'truvia', 'medora'];
const write = (name, svg) => { const p = `public/images/${name}.svg`; mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, svg); };
for (const [name, w, h] of slots) {
  const fs = Math.max(10, Math.round(Math.min(w, h) / 9));
  write(name, `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="#C9CFD2"/><text x="50%" y="50%" fill="#6B757A" font-family="Arial, sans-serif" font-size="${fs}" font-weight="600" text-anchor="middle" dominant-baseline="middle">${w}×${h}</text></svg>`);
}
logos.forEach((n, i) => write(`logos/${n}`, `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="40" viewBox="0 0 120 40"><rect width="120" height="40" rx="6" fill="#9AA4AE"/><text x="60" y="21" fill="#fff" font-family="Arial, sans-serif" font-size="11" font-weight="700" text-anchor="middle" dominant-baseline="middle">LOGO ${i + 1} 120×40</text></svg>`));
// semnătura fondatorului: placeholder transparent, discret (stă în spatele numelui)
write('signature', `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="200" viewBox="0 0 400 200"><rect x="2" y="2" width="396" height="196" rx="8" fill="none" stroke="#C9CFD2" stroke-width="2" stroke-dasharray="8 6"/><text x="200" y="40" fill="#AEB6BC" font-family="Arial, sans-serif" font-size="14" font-weight="600" text-anchor="middle">SEMNĂTURĂ 400×200</text></svg>`);
console.log(`${slots.length + logos.length + 1} placeholdere generate`);
