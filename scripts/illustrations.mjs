// Generează ilustrațiile vectoriale ale site-ului D DENT în /public/images.
// Aceleași nume și proporții ca sloturile din șablon; stil plat, în paleta site-ului.
// Rulare: node scripts/illustrations.mjs
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname } from 'node:path';

const C = {
  primary: '#155dfc', dark: '#1447e6', light: '#3080ff', navy: '#0f172b', slate: '#62748e',
  b50: '#f3f7ff', b100: '#e6efff', b200: '#cfdffe', b300: '#a9c5fd', white: '#ffffff',
  gray: '#e7ebef', steel: '#c3ccd8', lamp: '#fff4cc', mint: '#bdf0df', coral: '#f28b82', lip: '#d9706b',
};
const SKIN = ['#f2c9a8', '#d9a07a', '#a86a45', '#e8b894', '#7b4b2e'];

const svg = (w, h, body, defs = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${body}</svg>`;
const write = (name, content) => { const p = `public/images/${name}.svg`; mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, content); };

/* ---------- piese reutilizabile ---------- */
const TOOTH = 'M50 18C40 8 22 6 14 16 4 28 8 48 14 62c6 14 6 34 14 42 8 6 12-8 14-20 2-10 4-14 8-14s6 4 8 14c2 12 6 26 14 20 8-8 8-28 14-42 6-14 10-34 0-46C78 6 60 8 50 18Z';
const tooth = (x, y, s, fill = C.white, stroke = C.b300, sw = 3) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="${TOOTH}" fill="${fill}" stroke="${stroke}" stroke-width="${sw / s}" stroke-linejoin="round"/><path d="M26 22c-6 4-8 12-6 20" fill="none" stroke="${C.b200}" stroke-width="${5 / s}" stroke-linecap="round"/></g>`;
const sparkle = (x, y, s, fill = C.primary, o = 1) =>
  `<path transform="translate(${x} ${y}) scale(${s})" opacity="${o}" fill="${fill}" d="M0-10C1.6-2.4 2.4-1.6 10 0 2.4 1.6 1.6 2.4 0 10-1.6 2.4-2.4 1.6-10 0-2.4-1.6-1.6-2.4 0-10Z"/>`;
const bgGrad = (id, a = C.b100, b = C.b50) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const blob = (cx, cy, r, fill = C.b200, o = 0.6) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" opacity="${o}"/>`;

// scaun stomatologic, orientat spre stânga; (x,y) = baza, s = scară
function chair(x, y, s = 1, seat = C.primary) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="6" rx="120" ry="14" fill="${C.navy}" opacity=".08"/>
    <path d="M-70 0h140l-18-26h-104z" fill="${C.navy}"/>
    <rect x="-14" y="-90" width="28" height="66" rx="6" fill="${C.steel}"/>
    <path d="M-150-118c0-14 10-22 24-22h176c14 0 22 8 22 20v8c0 10-8 18-18 18h-184c-12 0-20-10-20-24z" fill="${seat}"/>
    <path d="M60-116l90-64c10-7 22-4 28 5l4 6c6 9 3 21-6 27l-90 58z" fill="${seat}"/>
    <rect x="168" y="-214" width="58" height="30" rx="15" transform="rotate(-35 197 -199)" fill="${C.dark}"/>
    <path d="M-150-110c0-6 6-10 12-10h70" fill="none" stroke="${C.white}" stroke-opacity=".35" stroke-width="6" stroke-linecap="round"/>
    <rect x="-210" y="-128" width="60" height="18" rx="9" fill="${C.dark}"/>
  </g>`;
}
// lampă pe braț articulat, cu con de lumină; (x,y) = punct de prindere sus
function lamp(x, y, s = 1, reach = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 0v60l${-140 * reach} 40" fill="none" stroke="${C.steel}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="0" cy="60" r="10" fill="${C.slate}"/>
    <path d="M${-140 * reach - 60} 186l60-86 60 86z" fill="${C.lamp}" opacity=".7"/>
    <ellipse cx="${-140 * reach}" cy="104" rx="46" ry="22" fill="${C.navy}"/>
    <ellipse cx="${-140 * reach}" cy="110" rx="34" ry="12" fill="${C.lamp}"/>
  </g>`;
}
// dulăpior cu sertare
function cabinet(x, y, w = 150, h = 170) {
  const d = [0, 1, 2].map((i) => `<rect x="${x + 12}" y="${y + 14 + i * (h - 20) / 3}" width="${w - 24}" height="${(h - 20) / 3 - 10}" rx="6" fill="${C.b50}"/><rect x="${x + w / 2 - 18}" y="${y + 14 + i * (h - 20) / 3 + ((h - 20) / 3 - 10) / 2 - 3}" width="36" height="6" rx="3" fill="${C.steel}"/>`).join('');
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${C.white}" stroke="${C.b200}" stroke-width="3"/>${d}`;
}
// plantă în ghiveci
const plant = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M0-40c-30-20-40-60-30-90 20 20 34 50 30 90z" fill="#7cc9a4"/><path d="M0-40c26-26 50-46 70-50-6 30-30 50-70 50z" fill="#5fb48d"/>
  <path d="M0-40c-4-40 6-80 26-104 8 36-4 74-26 104z" fill="#8fd6b3"/>
  <path d="M-30-40h60l-8 46h-44z" fill="${C.primary}"/></g>`;
// fereastră cu jaluzele
const windowEl = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${C.white}" stroke="${C.b200}" stroke-width="4"/>
  ${Array.from({ length: Math.floor(h / 22) }, (_, i) => `<rect x="${x + 10}" y="${y + 12 + i * 22}" width="${w - 20}" height="10" rx="5" fill="${C.b100}"/>`).join('')}`;

// bust abstract (fără trăsături faciale) — cx, top = partea de sus a capului, s = scară
function bust(cx, top, s, { skin = SKIN[0], scrub = C.primary, hair = C.navy, style = 'short', mask = false } = {}) {
  const hairShape = {
    short: `<path d="M-62-6c-4-46 26-74 62-74s68 26 62 74c-8-24-30-36-62-36s-54 12-62 36z" fill="${hair}"/>`,
    bun: `<circle cx="0" cy="-92" r="26" fill="${hair}"/><path d="M-64 4c-6-52 24-82 64-82s70 30 64 82c-6-30-30-48-64-48s-58 18-64 48z" fill="${hair}"/>`,
    long: `<path d="M-70 110c-20-60-14-120 0-150 14-30 40-40 70-40s56 10 70 40c14 30 20 90 0 150-10-60-20-100-70-112-50 12-60 52-70 112z" fill="${hair}"/>`,
    curly: `${[-50, -25, 0, 25, 50].map((dx, i) => `<circle cx="${dx}" cy="${-52 + (i % 2) * 8}" r="30" fill="${hair}"/>`).join('')}`,
    none: '',
  }[style];
  return `<g transform="translate(${cx} ${top + 80 * s}) scale(${s})">
    ${style === 'long' ? hairShape : ''}
    <path d="M-170 330c0-110 60-170 170-170s170 60 170 170z" fill="${scrub}"/>
    <path d="M-40 162l40 70 40-70z" fill="${skin}"/>
    <path d="M-40 162l40 70 40-70" fill="none" stroke="${C.white}" stroke-opacity=".5" stroke-width="6" stroke-linejoin="round"/>
    <rect x="-26" y="96" width="52" height="80" rx="22" fill="${skin}"/>
    <ellipse cx="0" cy="40" rx="64" ry="80" fill="${skin}"/>
    ${style !== 'long' ? hairShape : `<path d="M-64 10c0-50 26-80 64-80s64 30 64 80c-14-36-36-50-64-50s-50 14-64 50z" fill="${hair}"/>`}
    ${mask ? `<path d="M-58 52c20 34 96 34 116 0v40c-20 30-96 30-116 0z" fill="${C.b100}"/><path d="M-58 60l-20-14M58 60l20-14" stroke="${C.b100}" stroke-width="4"/>` : ''}
    <g transform="translate(92 250) scale(.32)"><path d="${TOOTH}" fill="${C.white}"/></g>
  </g>`;
}
// pacient întins în scaun (abstract)
const patient = (x, y, s, skin = SKIN[1], hair = C.navy, cloth = C.mint) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-190-150c0-20 16-30 40-30h180c20 0 30 10 30 22v8c0 10-10 18-22 18h-198c-18 0-30-6-30-18z" fill="${cloth}"/>
  <path d="M30-180l80-52c10-6 22-2 26 8l2 4c4 10 0 20-10 26l-78 48z" fill="${cloth}"/>
  <circle cx="168" cy="-262" r="38" fill="${skin}"/><path d="M140-290c20-24 60-20 70 8-20-6-48-4-70-8z" fill="${hair}"/>
  <path d="M100-210l40-10" stroke="${C.white}" stroke-width="18" stroke-linecap="round"/></g>`;
// medic în picioare (abstract), (x,y)= tălpi
const dentist = (x, y, s, skin = SKIN[0], scrub = C.light, hair = C.navy) => `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-46" y="-200" width="40" height="200" rx="18" fill="${C.navy}"/><rect x="6" y="-200" width="40" height="200" rx="18" fill="${C.navy}"/>
  <path d="M-80-180c0-110 20-170 80-170s80 60 80 170z" fill="${scrub}"/>
  <path d="M60-310c40 20 70 50 90 80" fill="none" stroke="${scrub}" stroke-width="40" stroke-linecap="round"/>
  <circle cx="156" cy="-226" r="16" fill="${skin}"/>
  <path d="M164-232l40-36" stroke="${C.steel}" stroke-width="6" stroke-linecap="round"/><circle cx="208" cy="-272" r="9" fill="${C.steel}"/>
  <rect x="-18" y="-382" width="36" height="44" rx="14" fill="${skin}"/>
  <circle cx="0" cy="-420" r="50" fill="${skin}"/>
  <path d="M-52-424c0-40 24-60 52-60s52 20 52 60c-14-20-30-28-52-28s-38 8-52 28z" fill="${hair}"/>
  <path d="M-44-410c14 30 74 30 88 0v32c-16 26-72 26-88 0z" fill="${C.b100}"/>
  <path d="M-30-340l30 40 30-40" fill="none" stroke="${C.white}" stroke-opacity=".6" stroke-width="6"/></g>`;
// zâmbet (buze + dinți); clean = dinți albi și aliniați
function smile(cx, cy, s, clean = true) {
  const teeth = [];
  const n = 8;
  for (let i = 0; i < n; i++) {
    const t = (i - (n - 1) / 2) / ((n - 1) / 2);
    const w = 52 - Math.abs(t) * 14, h = 64 - Math.abs(t) * 18;
    const x = t * 205 - w / 2, y = -30 + t * t * 26;
    const rot = clean ? 0 : [4, -6, 3, -2, 5, -4, 6, -3][i];
    const fill = clean ? C.white : ['#f2e2b6', '#ead59f', '#f0dfae', '#e9d49c', '#efdcaa', '#e6cf95', '#f1e0b0', '#e8d39b'][i];
    teeth.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="#e5e7eb" stroke-width="2" transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"/>`);
  }
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <path d="M-300-40c60-50 140-70 220-56 30 6 50 6 80 0 80-14 160 6 220 56-70 140-200 180-260 180s-190-40-260-180z" fill="${C.lip}"/>
    <path d="M-250-30c80-30 170-34 250-30 80-4 170 0 250 30-60 90-160 120-250 120s-190-30-250-120z" fill="#5b1f24"/>
    <clipPath id="m${cx}${cy}${clean}"><path d="M-250-30c80-30 170-34 250-30 80-4 170 0 250 30-60 90-160 120-250 120s-190-30-250-120z"/></clipPath>
    <g clip-path="url(#m${cx}${cy}${clean})">${teeth.join('')}<path d="M-200 70c60 30 140 40 200 40s140-10 200-40v60h-400z" fill="#c45a63"/></g>
    <path d="M-240-60c80-20 160-24 240-14 80-10 160-6 240 14" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="10" stroke-linecap="round"/>
  </g>`;
}

/* ---------- scene ---------- */
const files = {};

// HERO 01 — cabinet stomatologic
files['hero/home-marquee/01'] = svg(600, 500,
  `<rect width="600" height="500" fill="url(#g)"/>${windowEl(40, 50, 170, 150)}<rect y="400" width="600" height="100" fill="${C.b100}"/>
   ${cabinet(420, 230)}${plant(80, 400, .9)}${lamp(430, 0, 1, 1.1)}${chair(300, 400, .95)}${sparkle(520, 80, 1.6)}${sparkle(555, 120, .9, C.light)}`,
  bgGrad('g'));

// HERO 02 — dinte strălucitor + periuță
files['hero/home-marquee/02'] = svg(600, 500,
  `<rect width="600" height="500" fill="url(#g)"/>${blob(300, 250, 190, C.b200, .5)}${blob(470, 120, 60, C.b300, .35)}
   ${tooth(195, 110, 2.1)}
   <g transform="rotate(-35 300 260)"><rect x="140" y="390" width="360" height="30" rx="15" fill="${C.primary}"/><rect x="420" y="384" width="90" height="42" rx="14" fill="${C.dark}"/>
   ${Array.from({ length: 9 }, (_, i) => `<rect x="${150 + i * 12}" y="350" width="8" height="40" rx="4" fill="${i % 2 ? C.white : C.b200}"/>`).join('')}</g>
   ${sparkle(150, 120, 2.2)}${sparkle(470, 300, 1.6, C.light)}${sparkle(430, 90, 1, C.primary, .7)}${sparkle(120, 330, 1.1, C.light, .8)}`,
  bgGrad('g'));

// HERO 03 — zâmbet
files['hero/home-marquee/03'] = svg(600, 500,
  `<rect width="600" height="500" fill="#f6dccb"/><ellipse cx="300" cy="260" rx="380" ry="260" fill="#f2cfb8"/>
   ${smile(300, 270, .82)}${sparkle(470, 130, 2, C.white)}${sparkle(130, 150, 1.2, C.white, .9)}`);

// HERO 04 — tavă cu instrumente
files['hero/home-marquee/04'] = svg(600, 500,
  `<rect width="600" height="500" fill="url(#g)"/>${blob(120, 90, 90, C.b200, .5)}
   <rect x="70" y="150" width="460" height="260" rx="40" fill="${C.white}" stroke="${C.b200}" stroke-width="4"/><rect x="95" y="175" width="410" height="210" rx="26" fill="${C.b50}"/>
   <g transform="rotate(-12 300 280)"><rect x="150" y="270" width="230" height="12" rx="6" fill="${C.steel}"/><circle cx="400" cy="276" r="30" fill="${C.b200}" stroke="${C.steel}" stroke-width="8"/><circle cx="392" cy="268" r="9" fill="${C.white}" opacity=".8"/></g>
   <g transform="rotate(-12 300 330)"><rect x="140" y="325" width="260" height="10" rx="5" fill="${C.slate}"/><path d="M400 330q30-6 34-30" fill="none" stroke="${C.slate}" stroke-width="6" stroke-linecap="round"/></g>
   <g transform="rotate(8 300 220)"><rect x="160" y="210" width="220" height="10" rx="5" fill="${C.steel}"/><path d="M380 215l40-8M380 215l40 10" stroke="${C.steel}" stroke-width="6" stroke-linecap="round"/></g>
   <rect x="440" y="330" width="60" height="22" rx="11" fill="${C.white}" stroke="${C.b200}" stroke-width="3"/><rect x="440" y="300" width="60" height="22" rx="11" fill="${C.white}" stroke="${C.b200}" stroke-width="3"/>
   <path d="M110 200l14 120h50l14-120z" fill="${C.b300}" opacity=".8"/><ellipse cx="149" cy="200" rx="39" ry="10" fill="${C.b200}"/>
   ${sparkle(500, 100, 1.5)}`,
  bgGrad('g'));

// SEMNĂTURĂ — linie de mână, discretă (stă în spatele numelui)
files['signature'] = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="200" viewBox="0 0 400 200"><path d="M30 140c20-60 40-100 60-100s-10 90-20 100c30-50 60-80 70-60s-20 50 0 40 40-60 60-50-20 60 10 50 50-70 80-60-30 70 10 60c20-6 40-40 60-30" fill="none" stroke="#94a3b8" stroke-opacity=".55" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 162c80-14 180-18 300-8" fill="none" stroke="#94a3b8" stroke-opacity=".45" stroke-width="2.5" stroke-linecap="round"/></svg>`;

// ECHIPĂ — portrete abstracte
const teamBg = (id, a, b) => bgGrad(id, a, b);
files['team/dr-james'] = svg(600, 800, `<rect width="600" height="800" fill="url(#g)"/>${blob(470, 160, 120, C.white, .35)}${bust(300, 190, 1.55, { skin: SKIN[2], scrub: C.primary, hair: '#1f2937', style: 'short' })}`, teamBg('g', '#cfe0ff', '#eaf1ff'));
files['team/dr-emily'] = svg(600, 800, `<rect width="600" height="800" fill="url(#g)"/>${blob(130, 170, 120, C.white, .35)}${bust(300, 190, 1.55, { skin: SKIN[0], scrub: '#2f6fd6', hair: '#3b2a20', style: 'bun' })}`, teamBg('g', '#dbe7ff', '#f3f7ff'));
files['team/dr-sophia'] = svg(600, 800, `<rect width="600" height="800" fill="url(#g)"/>${blob(460, 200, 110, C.white, .35)}${bust(300, 190, 1.55, { skin: SKIN[3], scrub: '#1d4ed8', hair: '#6b3f22', style: 'long' })}`, teamBg('g', '#d6e4ff', '#eef4ff'));

// TESTIMONIALE — avatare abstracte
[['sarah', SKIN[0], '#7c4a2a', 'long', '#bcd3ff'], ['michael', SKIN[1], '#1f2937', 'short', '#c7f0e2'], ['emily', SKIN[4], '#111827', 'curly', '#ffd9c7'], ['david', SKIN[3], '#5b4636', 'short', '#e3d9ff']]
  .forEach(([n, skin, hair, style, bg], i) => {
    files[`testimonials/${n}`] = svg(112, 112, `<rect width="112" height="112" fill="${bg}"/>${bust(56, 16, .3, { skin, hair, style, scrub: [C.slate, '#475569', C.primary, '#334155'][i] })}`);
  });

// LOGO-URI PARTENERI — mărci generice
const logoMarks = [
  `<circle cx="18" cy="20" r="11" fill="none" stroke="#64748b" stroke-width="4"/>`,
  `<path d="M8 30l10-20 10 20z" fill="#64748b"/>`,
  `<rect x="7" y="9" width="22" height="22" rx="6" fill="#64748b"/>`,
  `<g transform="translate(6 7) scale(.24)"><path d="${TOOTH}" fill="#64748b"/></g>`,
  `<path d="M18 8c8 8 8 16 0 24-8-8-8-16 0-24z" fill="#64748b"/><path d="M8 20h20" stroke="#fff" stroke-width="2"/>`,
  `<circle cx="13" cy="20" r="7" fill="#64748b"/><circle cx="24" cy="20" r="7" fill="#64748b" opacity=".6"/>`,
];
['wellix', 'nuvia', 'wellora', 'oralis', 'truvia', 'medora'].forEach((n, i) => {
  files[`logos/${n}`] = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="40" viewBox="0 0 120 40">${logoMarks[i]}<text x="38" y="26" fill="#64748b" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="700">Partener</text></svg>`;
});

// CLINICĂ
files['clinic/white-tablet-computer'] = svg(800, 600,
  `<rect width="800" height="600" fill="url(#g)"/>${blob(640, 120, 140, C.b200, .5)}${blob(120, 500, 120, C.b200, .4)}
   <g transform="rotate(-8 400 300)"><rect x="170" y="120" width="460" height="330" rx="34" fill="${C.white}" stroke="${C.b200}" stroke-width="4"/>
   <rect x="196" y="146" width="408" height="278" rx="14" fill="#16213d"/>
   <g opacity=".9">${Array.from({ length: 8 }, (_, i) => tooth(222 + i * 47, 190, .42, '#9fb6dd', '#c9d8f2', 2)).join('')}
   ${Array.from({ length: 8 }, (_, i) => `<g transform="translate(${222 + i * 47 + 42} 395) scale(.42 -.42)"><path d="${TOOTH}" fill="#8aa3cc" stroke="#c9d8f2" stroke-width="5"/></g>`).join('')}</g>
   <path d="M200 286c120 22 280 22 400 0" fill="none" stroke="#c9d8f2" stroke-opacity=".5" stroke-width="3"/>
   <circle cx="400" cy="436" r="0" fill="none"/></g>
   <path d="M120 600c20-80 60-120 120-140l60 30-40 110z" fill="${C.b300}"/><path d="M700 600c-20-80-60-120-120-140l-60 30 40 110z" fill="${C.b300}"/>
   ${sparkle(690, 260, 1.6)}`,
  bgGrad('g'));

files['clinic/checking-woman-teeth'] = svg(800, 600,
  `<rect width="800" height="600" fill="url(#g)"/>${windowEl(40, 40, 180, 170)}<rect y="500" width="800" height="100" fill="${C.b100}"/>
   ${cabinet(610, 330, 150, 170)}${lamp(560, 0, 1, 1)}${chair(340, 500, 1)}${patient(300, 492, .95)}${dentist(560, 520, .78, SKIN[0], C.light)}`,
  bgGrad('g'));

files['clinic/dental-tool'] = svg(600, 900,
  `<rect width="600" height="900" fill="url(#g)"/>${blob(300, 420, 230, C.b200, .5)}${blob(470, 160, 80, C.b300, .35)}
   <g transform="rotate(18 300 450)"><rect x="285" y="200" width="30" height="520" rx="15" fill="${C.steel}"/><rect x="291" y="230" width="18" height="160" rx="9" fill="${C.b50}" opacity=".7"/>
   <rect x="296" y="140" width="8" height="70" rx="4" fill="${C.steel}"/><circle cx="300" cy="120" r="48" fill="${C.b200}" stroke="${C.steel}" stroke-width="12"/><circle cx="286" cy="106" r="14" fill="${C.white}" opacity=".85"/></g>
   <g transform="rotate(-16 300 470)"><rect x="288" y="230" width="24" height="500" rx="12" fill="${C.slate}"/><path d="M300 232v-60q0-30 30-40" fill="none" stroke="${C.slate}" stroke-width="8" stroke-linecap="round"/></g>
   ${tooth(210, 640, 1.2)}${sparkle(120, 220, 1.8)}${sparkle(480, 700, 1.4, C.light)}`,
  bgGrad('g'));

files['clinic/video-thumbnail'] = svg(1600, 900,
  `<rect width="1600" height="900" fill="url(#g)"/>${windowEl(110, 90, 300, 280)}${windowEl(440, 90, 300, 280)}<rect y="740" width="1600" height="160" fill="${C.b100}"/>
   ${cabinet(1260, 470, 220, 270)}${plant(180, 740, 1.4)}${lamp(1100, 0, 1.5, 1.05)}${chair(820, 740, 1.5)}${patient(760, 728, 1.42)}${dentist(1150, 770, 1.15, SKIN[2], C.light)}`,
  bgGrad('g'));

files['clinic/dentist-checking'] = svg(800, 900,
  `<rect width="800" height="900" fill="url(#g)"/>${windowEl(60, 80, 200, 220)}<rect y="760" width="800" height="140" fill="${C.b100}"/>
   ${lamp(560, 120, 1.1, 1)}${chair(360, 760, 1.05)}${patient(320, 752, 1, SKIN[3], '#6b3f22')}${dentist(600, 790, .95, SKIN[1], C.primary)}${sparkle(700, 120, 1.8)}`,
  bgGrad('g'));

files['clinic/faq-image'] = svg(800, 1000,
  `<rect width="800" height="1000" fill="url(#g)"/>${blob(400, 470, 300, C.b200, .45)}
   <rect x="200" y="260" width="400" height="520" rx="30" fill="${C.white}" stroke="${C.b200}" stroke-width="5"/><rect x="320" y="230" width="160" height="60" rx="20" fill="${C.primary}"/>
   ${[0, 1, 2, 3].map((i) => `<circle cx="260" cy="${380 + i * 95}" r="18" fill="${i < 3 ? C.primary : C.b200}"/><path d="M251 ${380 + i * 95}l7 7 12-14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="${i < 3 ? 1 : 0}"/><rect x="300" y="${370 + i * 95}" width="${220 - i * 30}" height="20" rx="10" fill="${C.b100}"/>`).join('')}
   <g transform="translate(560 160)"><path d="M-110-90h220a40 40 0 0 1 40 40v90a40 40 0 0 1-40 40h-120l-60 50v-50h-40a40 40 0 0 1-40-40v-90a40 40 0 0 1 40-40z" fill="${C.primary}"/><text x="0" y="28" fill="#fff" font-family="Georgia, serif" font-size="110" text-anchor="middle">?</text></g>
   ${tooth(110, 760, 1.4)}${sparkle(680, 820, 2)}${sparkle(140, 220, 1.4, C.light)}`,
  bgGrad('g'));

// ÎNAINTE / DUPĂ
const compare = (clean) => svg(1600, 900,
  `<rect width="1600" height="900" fill="#f3d2bd"/><ellipse cx="800" cy="460" rx="900" ry="520" fill="#efc7ae"/>
   <ellipse cx="800" cy="900" rx="700" ry="160" fill="#e6b79b" opacity=".6"/>${smile(800, 440, 2.1, clean)}
   ${clean ? `${sparkle(1180, 250, 3, C.white)}${sparkle(1260, 330, 1.6, C.white)}${sparkle(380, 280, 2, C.white, .9)}` : ''}`);
files['comparisons/compare-before'] = compare(false);
files['comparisons/compare-after'] = compare(true);

// BLOG
files['blog/healthy-teeth'] = svg(800, 500,
  `<rect width="800" height="500" fill="url(#g)"/>${blob(250, 260, 170, C.b200, .5)}
   ${tooth(160, 120, 1.9)}
   <g transform="rotate(-20 560 260)"><rect x="420" y="250" width="300" height="70" rx="20" fill="${C.white}" stroke="${C.b200}" stroke-width="4"/><rect x="420" y="250" width="110" height="70" rx="20" fill="${C.primary}"/><rect x="700" y="268" width="40" height="34" rx="8" fill="${C.dark}"/><text x="590" y="296" fill="${C.primary}" font-family="Arial, sans-serif" font-size="26" font-weight="700" text-anchor="middle">PASTĂ</text></g>
   <g transform="rotate(25 600 160)"><rect x="470" y="150" width="260" height="22" rx="11" fill="${C.light}"/>${Array.from({ length: 7 }, (_, i) => `<rect x="${480 + i * 11}" y="118" width="7" height="32" rx="3.5" fill="${i % 2 ? C.white : C.b200}"/>`).join('')}</g>
   ${sparkle(110, 110, 1.8)}${sparkle(380, 90, 1.2, C.light)}${sparkle(700, 420, 1.5)}`,
  bgGrad('g'));

files['blog/dental-implants'] = svg(800, 500,
  `<rect width="800" height="500" fill="url(#g)"/>${blob(400, 260, 200, C.b200, .5)}
   <rect y="330" width="800" height="170" fill="#f2b8b5" opacity=".55"/><path d="M0 330c120-20 200 10 300 0s200-24 300-6 140 16 200 6v170H0z" fill="#ee9f9b" opacity=".6"/>
   ${tooth(130, 160, 1.5)}${tooth(540, 160, 1.5)}
   <g transform="translate(400 0)"><g transform="translate(-75 120) scale(1.5)"><path d="M14 16C4 28 8 48 14 62h72c6-14 10-34 0-46C78 6 60 8 50 18 40 8 22 6 14 16Z" fill="${C.white}" stroke="${C.b300}" stroke-width="2"/></g>
   <rect x="-34" y="214" width="68" height="18" rx="6" fill="${C.steel}"/>
   <path d="M-30 236h60l-6 150q-24 26-48 0z" fill="${C.slate}"/>
   ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M-34 ${252 + i * 22}l68 10" stroke="${C.steel}" stroke-width="7" stroke-linecap="round"/>`).join('')}</g>
   ${sparkle(400, 80, 1.8)}${sparkle(690, 110, 1.2, C.light)}`,
  bgGrad('g'));

files['blog/pediatric-dentistry'] = svg(800, 500,
  `<rect width="800" height="500" fill="url(#g)"/>${blob(400, 250, 200, '#ffe3b3', .55)}${blob(650, 100, 70, C.mint, .6)}${blob(140, 400, 80, '#ffd1d1', .6)}
   ${tooth(300, 110, 2)}
   <circle cx="370" cy="215" r="10" fill="${C.navy}"/><circle cx="430" cy="215" r="10" fill="${C.navy}"/><path d="M368 250q32 26 64 0" fill="none" stroke="${C.navy}" stroke-width="8" stroke-linecap="round"/>
   <circle cx="352" cy="240" r="12" fill="${C.coral}" opacity=".5"/><circle cx="448" cy="240" r="12" fill="${C.coral}" opacity=".5"/>
   <path d="M600 330l14 30 32 4-24 22 6 32-28-16-28 16 6-32-24-22 32-4z" fill="#ffc94d"/>
   <path d="M170 140l10 20 22 3-16 15 4 22-20-11-20 11 4-22-16-15 22-3z" fill="${C.light}"/>
   ${sparkle(560, 150, 1.6)}${sparkle(230, 330, 1.3, '#ffb020')}`,
  bgGrad('g', '#eaf1ff', '#fff8ec'));

// sloturile care au deja fotografie (scripts/photos.py -> .jpg) nu primesc ilustrație
const todo = Object.entries(files).filter(([name]) => !existsSync(`public/images/${name}.jpg`));
for (const [name, content] of todo) write(name, content);
console.log(`${todo.length} ilustrații generate (${Object.keys(files).length - todo.length} sloturi au fotografie)`);
