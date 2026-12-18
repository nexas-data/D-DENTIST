# D DENT — site de prezentare (Next.js)

Site one-page în limba română pentru clinica stomatologică **D DENT**, care reproduce structura și aspectul
șablonului de referință `astra-template-plum.vercel.app` (fără imaginile lui).
Stack: **Next.js 15 (App Router) + TypeScript + Tailwind CSS 3 + Framer Motion**, export static.

Previzualizare: https://claude.ai/artifact/W4WTwhyy8Z2KpC9waAK8L1#acasa

## Rulare

```bash
npm install
npm run dev        # http://localhost:3000 (dezvoltare)
npm run build      # export static în out/
npm start          # servește out/ pe http://localhost:3000
```

Unelte suplimentare:

```bash
node scripts/illustrations.mjs                                   # regenerează ilustrațiile vectoriale din public/images
node scripts/placeholders.mjs                                    # (opțional) revine la dreptunghiuri gri cu dimensiunea
node scripts/screenshots.mjs http://localhost:3000 docs/screenshots  # capturi 1440/1024/768/390 + erori consolă
node scripts/build-artifact.mjs                                  # variantă cu căi relative (artifact/) pentru găzduire într-un subfolder
python3 scripts/patch-ovo.py Ovo-Regular.ttf app/fonts/ddent-serif.woff2  # regenerează fontul titlurilor (fonttools + brotli)
```

## Structură

| Fișier | Conținut |
|---|---|
| `lib/content.ts` | **toate textele** + datele de contact (TODO) |
| `tailwind.config.ts` | tokenii de design măsurați din șablon: culori, fonturi, raze, umbre, durate |
| `app/layout.tsx` | fonturi: DDent Serif (Ovo + diacritice), Inter, Onest; meta SEO |
| `app/fonts/` | fontul titlurilor (derivat din Ovo, licență OFL — vezi `OFL.txt`) |
| `components/Header.tsx` | bara de sus, navbar sticky cu dropdown-uri, meniu mobil |
| `components/Sections1.tsx` | Hero + carusel curbat + misiune, Despre noi (contoare), Servicii + video, Echipă |
| `components/Sections2.tsx` | Testimoniale + logo-uri, slider înainte/după, Programare |
| `components/Sections3.tsx` | Prețuri, Blog, FAQ, CTA, banda „Ne găsești și pe”, Footer |
| `components/ui.tsx` | butoane, eyebrow, contor, marquee |
| `SPEC.md` | măsurătorile din șablon (fonturi, culori, spațiere, animații, sloturi imagini) |
| `docs/screenshots/` | capturi full-page la cele 4 lățimi |
| `scripts/` | ilustrații, placeholdere, capturi, build artefact, patch font |

Ancore: `#acasa`, `#despre`, `#servicii`, `#echipa`, `#testimoniale`, `#programare`, `#preturi`, `#blog`, `#faq`, `#contact`.

## Imagini (`public/images`, ilustrații vectoriale SVG)

Toate imaginile sunt ilustrații plate desenate în cod (`scripts/illustrations.mjs`), în paleta site-ului:
cabinet cu scaun stomatologic, dinte cu periuță, zâmbet, instrumente, radiografie pe tabletă, implant,
înainte/după etc. Echipa și testimonialele folosesc **portrete abstracte** (fără trăsături faciale), ca să nu
pară persoane reale. Nicio imagine nu provine din șablon.

Au aceleași nume și proporții ca sloturile din șablon. Când ai fotografii proprii (mai ales cu echipa),
înlocuiește fișierele; dacă folosești `.jpg`/`.webp`, schimbă extensia în `lib/content.ts`.

| Fișier | Dimensiune | Unde apare |
|---|---|---|
| `hero/home-marquee/01–04` | 600×500 | caruselul curbat din hero |
| `signature` | 400×200 | semnătura fondatorului (în spatele numelui) |
| `team/dr-james` | 600×800 | avatarul fondatorului + cardul DR2 |
| `team/dr-emily`, `team/dr-sophia` | 600×800 | cardurile DR1 și DR3 |
| `clinic/white-tablet-computer`, `clinic/checking-woman-teeth` | 800×600 | cele două imagini de sub misiune |
| `clinic/dental-tool` | 600×900 | Despre noi |
| `clinic/video-thumbnail` | 1600×900 | banda video „Grijă pentru tine, mereu” |
| `testimonials/sarah, michael, emily, david` | 112×112 | avatarele DR4–DR7 |
| `logos/wellix … medora` | 120×40 | banda de logo-uri parteneri |
| `comparisons/compare-before`, `compare-after` | 1600×900 | slider înainte/după |
| `clinic/dentist-checking` | 800×900 | lângă formularul de programare |
| `blog/healthy-teeth, dental-implants, pediatric-dentistry` | 800×500 | articolele de blog |
| `clinic/faq-image` | 800×1000 | lângă FAQ |

## TODO de completat

Caută `TODO` în cod:

```bash
grep -rn TODO lib components
```

- **Contact** (`lib/content.ts` → `CONTACT`): telefon (afișat + link `tel:`), email, adresă, program luni–vineri.
- **Social** (`SOCIAL`): Facebook, Instagram, X/Twitter, LinkedIn; linkurile medicilor din cardurile echipei (`components/Sections1.tsx`).
- **Nume medici**: DR1, DR2, DR3 sunt nume de test.
- **Testimoniale**: DR4–DR7 și textele sunt de test — înlocuiește cu recenzii reale, cu acordul pacienților.
- **Logo-uri parteneri**: 6 mărci generice „Partener” în banda de sub testimoniale.
- **Fotografii**: ilustrațiile (în special portretele echipei) se înlocuiesc cu fotografii reale ale clinicii.
- **Video**: linkul videoclipului de prezentare (`SERVICES.video.url`).
- **Formular programare** (`components/Sections2.tsx`): momentan afișează doar confirmarea; conectează-l la un backend / serviciu de email.
- **Newsletter** (`components/Sections3.tsx`): conectează la Mailchimp / Brevo etc.
- **Pagini legale** (`FOOTER.legal`) și linkul „Politicii de confidențialitate” din formular.
- **Prețuri, articole blog, răspunsuri FAQ** (adresă, parcare, program): traduse după șablon — verifică-le înainte de lansare.

## Verificare efectuată

- Șablonul a fost analizat cu Playwright la 1440 / 1024 / 768 / 390 px; poziția și înălțimea fiecărei secțiuni au fost comparate
  cu cele ale site-ului (diferențe doar unde textul românesc e mai lung — vezi „Diferențe rămase” în `SPEC.md`).
- Build de producție fără erori TypeScript/ESLint; fără erori în consolă și fără scroll orizontal la cele 4 lățimi.
- Lighthouse (local): Accesibilitate 97, Best Practices 100, SEO 100. Singura observație: contrastul textelor mici
  albastre `#155dfc` pe fundal gri `#e7ebef` — culori preluate exact din șablon.
  Scorul de Performanță nu poate fi calculat în container (Chromium-ul headless nu raportează LCP stabil).
- Testate automat: dropdown-uri, header la scroll, meniu mobil + derulare la ancore, contoare, acordeon FAQ,
  slider înainte/după (mouse + tastatură), modal video (Escape), trimiterea formularului, toate ancorele interne.
