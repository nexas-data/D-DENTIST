# SPEC.md — D DENT (specificație de design)

> **Important – stare măsurători:** șablonul de referință `https://astra-template-plum.vercel.app/`
> **nu a putut fi deschis** din mediul de lucru (rețeaua containerului blochează domeniul:
> `HTTP 403 – no rule or network setting allows this host`). Prin urmare **Pasul 1 (analiza cu
> Playwright, stilurile computate și diff-ul vizual) NU a fost făcut pe șablon.**
>
> Valorile de mai jos sunt **valorile implementate** în site (nu măsurători din șablon). Toate sunt
> centralizate în `tailwind.config.ts`, `app/layout.tsx` și `app/globals.css`, ca să poată fi
> înlocuite rapid cu valorile reale după ce domeniul este permis (vezi „Pași rămași” în README).

## Tipografie
| Rol | Font | Greutăți | Dimensiune (mobil → desktop) | Line-height | Letter-spacing |
|---|---|---|---|---|---|
| H1 hero | Plus Jakarta Sans | 800 | 44 → 56 → 68 px | 1.04 | -0.03em |
| H2 secțiuni | Plus Jakarta Sans | 700 | 34 → 48 px (CTA 52) | 1.10 | -0.02em |
| H3 carduri | Plus Jakarta Sans | 700 | 20–22 px | 1.3 | -0.01em |
| Eyebrow | Inter | 600, UPPERCASE | 13 px | — | 0.14em |
| Text | Inter | 400/500 | 16–18 px | 1.65–1.7 | 0 |
| Butoane | Inter | 600 | 15 px | — | 0 |
| Marquee | Plus Jakarta Sans | 700 | 30 → 44 px | — | -0.01em |

Fonturi încărcate cu `next/font/google` (subseturi `latin` + `latin-ext` pentru diacritice).

## Culori
| Token | Hex | Utilizare |
|---|---|---|
| `ink` | `#0B2530` | titluri, bandă misiune, footer, card preț evidențiat |
| `body` | `#4A5D66` | paragrafe |
| `primary` | `#0E6E6A` | butoane, accente, marquee, CTA |
| `primary-dark` | `#0A524F` | hover butoane, gradient CTA |
| `primary-light` | `#E3F2EF` | fundal iconițe bifă |
| `accent` | `#9FE0D1` | eyebrow pe fundal închis, badge, newsletter |
| `surface` | `#F4F8F7` | secțiuni alternante |
| `line` | `#DCE6E4` | borduri, separatoare |
| stele | `#F5B83D` | rating testimoniale |

Gradiente: CTA `from-primary-dark via-primary/90 to-primary/60` (stânga→dreapta); overlay imagini
`from-ink/60 → transparent` (jos→sus); blob hero `accent/30` blur 64px.

## Layout
- max-width conținut: **1240 px**; padding lateral 20 px (mobil) / 32 px (≥768).
- Padding vertical secțiuni: 80 px (mobil) / 128 px (≥768). Hero: top 120/150 px.
- Gap grile: 24 px carduri, 48–80 px coloane.
- Breakpoint-uri Tailwind: sm 640, md 768, lg 1024, xl 1280. Navbar complet ≥1024, meniu burger sub.

## Raze, umbre, z-index
- `rounded-card` 20 px (carduri servicii, echipă, testimoniale, blog, FAQ); `rounded-xl2` 28 px (imagini mari, prețuri, CTA, formular); butoane `rounded-full`.
- `shadow-soft`: `0 4px 14px rgba(11,37,48,.08)`; `shadow-card` (hover): `0 10px 30px -12px rgba(11,37,48,.18)`.
- z-index: header 50, meniu mobil 55, buton burger 60.

## Animații (Framer Motion + CSS)
| Element | Comportament | Durată / easing |
|---|---|---|
| Easing global | `cubic-bezier(0.22, 1, 0.36, 1)` | — |
| Reveal la scroll | fade + translateY 40px → 0, o singură dată, la 20% vizibil | 0.8 s, decalaj 0.1 s între carduri |
| H1 hero | fiecare cuvânt urcă din mască (`y 110% → 0`) | 0.9 s, stagger 0.08 s |
| Imagine hero | scale 0.94 → 1 + parallax la scroll (0 → 12%) | 1.2 s |
| Badge-uri hero | slide-in din stânga / de sus | 0.8 s, delay 0.9–1.05 s |
| Imagini (despre, echipă, programare) | clip-path inset 12% → 0 + zoom 1.15 → 1 | 1.1 s / 1.4 s |
| Navbar | sticky; după 20 px fundal alb 85% + blur + umbră, înălțime 88 → 72 px; se ascunde la scroll în jos după 400 px și reapare la scroll în sus | 0.5 s / 0.45 s |
| Link activ navbar | punct animat (`layoutId`) sub secțiunea curentă | spring |
| Meniu mobil | dezvăluire circulară (clip-path circle) + linkuri în stagger | 0.6 s, 0.05 s |
| Butoane | săgeata iese sus-dreapta și o copie intră de jos-stânga; fundal schimbat | 0.5 s / 0.3 s |
| Carduri servicii/prețuri | ridicare -8 px + umbră; imagine zoom 1.1; subliniere „Află mai multe” | 0.5–0.7 s |
| Contoare | 0 → valoare când 60% din element e vizibil | 2 s, `cubic-bezier(.16,1,.3,1)` |
| Marquee | bandă infinită, pauză la hover | 30 s linear |
| Testimoniale | slider scroll-snap, butoane ←/→, taste săgeți, puncte, autoplay 5 s (pauză la hover/focus) | smooth |
| FAQ | acordeon cu înălțime animată, „+” se transformă în „–” | 0.45 s / 0.35 s |
| `prefers-reduced-motion` | toate animațiile dezactivate | — |

## Sloturi imagini (placeholdere în `public/images`, SVG gri cu dimensiunea)
hero-main 640×760 · hero-badge-avatar-1..3 80×80 · founder-signature 96×96 · about-1 600×720 ·
about-2 420×500 · service-1..6 640×440 · team-1..3 600×720 · testimonial-1..4 96×96 ·
booking 640×820 · blog-1..3 800×560 · cta-bg 1600×720.
Toate folosesc `object-fit: cover`, razele de mai sus și overlay-urile descrise.
