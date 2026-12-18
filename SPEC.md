# SPEC.md — D DENT (măsurători din șablonul de referință)

Sursă: `https://astra-template-plum.vercel.app/`, analizat cu Playwright la 1440 / 1024 / 768 / 390 px
(capturi full-page, arbore DOM cu clase, stiluri computate, fișierul CSS compilat). Șablonul e construit cu
Next.js + Tailwind CSS v4; clasele lui au fost transpuse 1:1 în Tailwind v3 (vezi `tailwind.config.ts`).

## Fonturi
| Rol | Familie (șablon) | Folosit în D DENT | Greutate |
|---|---|---|---|
| Titluri (`font-heading`) | **Ovo** | **DDent Serif** = Ovo + glifele ă Ă ș Ș ț Ț (Ovo nu le are; adăugate cu `scripts/patch-ovo.py`, licență OFL, redenumit) | 400 |
| Text (`font-body`) | **Inter** | Inter (latin + latin-ext) | 400 / 500 |
| Butoane, eyebrow, logo (`font-ui`) | **Onest** | Onest (latin + latin-ext) | 500 / 600 |

## Scara tipografică (Tailwind)
| Element | Clase | Valori la 1440 px |
|---|---|---|
| H1 hero | `text-5xl md:text-7xl lg:text-8xl leading-tight tracking-tight` | 96px / 120px, −2.4px |
| H2 secțiuni | `text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight` | 60px / 75px, −1.5px |
| Text misiune | ca H2, `max-w-4xl`, centrat | 60px / 75px |
| Eyebrow | `text-xs font-ui font-semibold uppercase tracking-wide text-primary` | 12px / 16px, +0.3px |
| Subtitlu hero / CTA | `text-lg` | 18px / 28px |
| Paragrafe | `text-base leading-relaxed text-foreground/70` | 16px / 26px |
| Titlu card serviciu | `text-3xl font-heading` | 30px / 36px |
| Titlu prețuri / blog / testimonial | `text-2xl font-heading` | 24px / 32px |
| Preț | `text-5xl sm:text-6xl font-heading` | 60px |
| Statistici | `text-5xl md:text-6xl font-heading` | 60px |
| Navigație | `text-sm font-medium text-foreground/70` | 14px / 20px |
| Butoane | `text-sm font-ui font-medium` | 14px / 20px |

## Culori
| Token | Hex | Utilizare |
|---|---|---|
| `primary` | `#155dfc` | butoane, eyebrow, iconițe, bara de sus, banda „Ne găsești și pe” |
| `primary-dark` | `#1447e6` | hover butoane |
| `primary-light` | `#3080ff` | link „Contactează-ne” pe fundal închis |
| `foreground` | `#0f172b` | titluri, text principal, buton „Programează-te” din navbar |
| `foreground-muted` | `#62748e` | text secundar (prețuri, blog) |
| `background` | `#ffffff` | carduri, secțiuni albe |
| `background-secondary` | `#f6f8fa` | Prețuri, FAQ, CTA |
| `background-tertiary` | `#e7ebef` | Testimoniale, slider înainte/după, Programare, Blog |
| `border` | `#dadfe4` | borduri carduri preț / FAQ |
| `slate-950` | `#020618` | bara „Ai nevoie de un plan personalizat?” |
| succes | `#00bb7f` | bifele din planuri |
| overlay marquee logo-uri | `#e2e8f0` | gradient 200px la margini |
| footer | `primary/10` → `#e8effe` (opac), bara de jos `primary/3` → `#e1eafe` |

Gradiente: hero, servicii și CTA folosesc `bg-gradient-to-b from-primary/10 to-background` (CTA: `to-background-secondary`).
Overlay video: `bg-black/50`. Filtru „înainte”: `sepia(0.4) saturate(1.5) hue-rotate(-10deg)`.

## Layout și spațiere
- `.container`: lățime 100%, `margin: auto`, padding orizontal 16px, max-width 640 / 768 / 1024 / 1280 / 1536 la breakpoint-urile sm/md/lg/xl/2xl (la 1440 px conținutul are 1248 px).
- Secțiuni: `py-20 md:py-24 lg:py-32` (80 / 96 / 128 px). Echipa și CTA au doar `pb-*` (continuă secțiunea anterioară).
- Hero: `pt-44 lg:pt-52` (176 / 208 px) sub header-ul fix (bară de sus 36 px + nav 80 px).
- Header-ul titlurilor → conținut: `mt-16 lg:mt-20`. Grile de carduri: `gap-6` (prețuri `lg:gap-8`).
- Despre: grilă 5 coloane (3 + 2), `gap-12 lg:gap-16`, coloana stângă `space-y-16`.
- Testimoniale: 2 coloane de carduri (`gap-4`, a doua decalată `sm:mt-8`) + text la dreapta, `lg:gap-20`.
- Programare: formular suprapus peste imagine (`lg:-mr-12`, imagine `lg:-my-2`), card `p-6 sm:p-8 lg:p-10`.

## Raze, umbre, z-index
- Raze: `rounded-lg` 12px (inputuri, bara preț), `rounded-xl` 16px (imagini misiune, FAQ, card nume echipă), `rounded-2xl` 24px (carduri, imagini mari), `rounded-3xl` 24px (CTA), butoane `rounded-full`.
- Umbre: `shadow-sm` header la scroll; `hover:shadow-lg` carduri servicii; `hover:shadow-md` prețuri și blog; `shadow-xl` dropdown; `shadow-2xl` mâner slider.
- z-index: header 50, dropdown 50, modal video 100.

## Butoane
- Primar: `h-13 (52px) px-8 rounded-full bg-primary text-white hover:bg-primary-dark`, săgeată 20px, `gap-4`.
- Navbar: `h-11 (44px) px-6 bg-foreground text-background hover:bg-foreground/90`.
- Telefon (ghost): `h-13 px-8 text-foreground hover:bg-foreground/5`, icon telefon în stânga.
- Outline (planuri): `border-2 border-primary text-primary hover:bg-primary/10`.
- Tranziții: `transition-all 150ms cubic-bezier(0.4, 0, 0.2, 1)`.

## Animații și interacțiuni (observate în șablon)
| Element | Comportament | Durată / easing |
|---|---|---|
| Pagină | fade-in la încărcare (wrapper `opacity 0 → 1`) | 0.5 s |
| Header | fix; la scroll primește `bg-background/80 backdrop-blur-md shadow-sm` | 150 ms |
| Dropdown Servicii / Pagini | apare la hover, `dropdownSlideIn` (opacity 0→1, translateY −10px→0) | 0.2 s |
| Meniu mobil | panou sub nav, grupuri care se deschid | 0.25 s |
| Marquee imagini hero | bandă infinită, decupată curbat (`clip-path: polygon(...)`), zoom imagine 1.1 la hover | 50.56 s linear; zoom 500 ms |
| Marquee logo-uri | bandă infinită, pauză la hover, gradient la margini, logo opacity 0.5→1 la hover | 32.4 s linear; 300 ms |
| Carduri servicii | `hover:shadow-lg`, săgeata „Află mai multe” se depărtează (`gap-2 → gap-3`) | 150 ms |
| Buton play video | `hover:scale-110 hover:bg-white/30` | 150 ms |
| Echipă / blog | zoom imagine 1.05 la hover; titlul blogului devine albastru | 150 ms |
| Slider înainte/după | tragere orizontală (mouse / touch), mâner cu `hover:scale-110`; + taste ← → | instant |
| FAQ | acordeon `max-h-0 ↔ max-h-96`, bordura devine `primary`, plus ↔ minus | 300 ms |
| Prețuri | `hover:border-primary/50 hover:shadow-md` | 150 ms |
| Statistici | **în șablon sunt statice**; animate 0 → valoare în D DENT (cerință explicită) | 2 s, `cubic-bezier(.16,1,.3,1)` |
| Testimoniale | **în șablon sunt grilă statică** (nu slider) — reprodusă ca atare | — |

Nu există animații de apariție la scroll pe secțiuni în șablon (verificat: niciun element ascuns înainte de scroll).

## Sloturi imagini (ilustrații vectoriale proprii în `public/images` — `scripts/illustrations.mjs`; aceleași nume ca în șablon, extensia `.svg`)
| Fișier | Dimensiune | Raport afișat |
|---|---|---|
| `hero/home-marquee/01–04` | 600×500 | `clamp(280px,80vw,600px)` × `clamp(300px,56vw,500px)` |
| `signature` | 400×200 | rotit −3° în spatele numelui |
| `team/dr-james` | 600×800 | avatar 80px rotund + card echipă 3:4 |
| `team/dr-emily`, `team/dr-sophia` | 600×800 | 3:4 |
| `clinic/white-tablet-computer`, `clinic/checking-woman-teeth` | 800×600 | 4:3 |
| `clinic/dental-tool` | 600×900 | coloana dreaptă din Despre (înălțimea coloanei) |
| `clinic/video-thumbnail` | 1600×900 | 4:3 mobil, 16:9 desktop |
| `testimonials/sarah, michael, emily, david` | 112×112 | rotund 56px |
| `logos/wellix, nuvia, wellora, oralis, truvia, medora` | 120×40 | logo |
| `comparisons/compare-before`, `compare-after` | 1600×900 | 1:1 mobil, 16:9 desktop |
| `clinic/dentist-checking` | 800×900 | 300 / 400 px înălțime, pe desktop înălțimea formularului |
| `blog/healthy-teeth, dental-implants, pediatric-dentistry` | 800×500 | 16:10 |
| `clinic/faq-image` | 800×1000 | 400 px mobil, înălțimea coloanei pe desktop |

## Diferențe rămase față de șablon (intenționate)
- Textele în română sunt mai lungi: H1 hero are 3 rânduri în loc de 2 (+~190 px la 1440), titlul secțiunii de programare are 3 rânduri.
- Formularul are bifă de confidențialitate obligatorie (cerință explicită) în loc de textul simplu.
- Statisticile sunt animate (cerință explicită).
- Logo-ul „Astra” nu e copiat; D DENT folosește iconița Tooth (Phosphor) + „D DENT” în Onest.
- Butonul play deschide un modal cu slot pentru video (`SERVICES.video.url`, TODO).
