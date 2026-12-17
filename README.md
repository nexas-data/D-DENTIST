# D DENT — site de prezentare (Next.js)

Site one-page în limba română pentru clinica stomatologică **D DENT**.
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
node scripts/placeholders.mjs                                    # regenerează imaginile placeholder
node scripts/screenshots.mjs http://localhost:3000 docs/screenshots  # capturi 1440/1024/768/390 + erori consolă
node scripts/build-artifact.mjs                                  # variantă cu căi relative (artifact/) pentru găzduire într-un subfolder
```

## Structură

| Fișier | Conținut |
|---|---|
| `lib/content.ts` | **toate textele** + datele de contact (TODO) |
| `tailwind.config.ts` | tokenii de design: culori, fonturi, raze, umbre, easing |
| `app/layout.tsx` | fonturi Google (Plus Jakarta Sans + Inter), meta SEO |
| `components/Navbar.tsx` | navbar sticky + meniu mobil |
| `components/Sections1.tsx` | Hero, Bandă misiune, Despre noi (+ contoare), Servicii, Marquee |
| `components/Sections2.tsx` | Echipă, Testimoniale (slider), Programare (formular) |
| `components/Sections3.tsx` | Prețuri, Blog, FAQ, CTA, Footer |
| `components/ui.tsx` | Reveal, RevealImage, Button, Counter, SectionHeading etc. |
| `SPEC.md` | specificația de design (tipografie, culori, spațiere, animații) |
| `docs/screenshots/` | capturi full-page la cele 4 lățimi |

Ancore: `#acasa`, `#despre`, `#servicii`, `#echipa`, `#testimoniale`, `#programare`, `#preturi`, `#blog`, `#faq`, `#contact`.

## Placeholdere imagini (`public/images`, SVG gri cu dimensiunea)

Înlocuiește-le cu fotografii proprii păstrând **numele și proporțiile** (sau schimbă extensia în `lib/content.ts` / componente dacă folosești `.jpg`/`.webp`):

| Fișier | Dimensiune | Unde apare |
|---|---|---|
| `hero-main` | 640×760 | imaginea mare din hero |
| `hero-badge-avatar-1..3` | 80×80 | avatarele din badge-ul „10K+ pacienți” |
| `founder-signature` | 96×96 | portretul DR1 din banda de misiune |
| `about-1`, `about-2` | 600×720, 420×500 | secțiunea Despre noi |
| `service-1..6` | 640×440 | cardurile de servicii |
| `team-1..3` | 600×720 | echipa (DR1, DR2, DR3) |
| `testimonial-1..4` | 96×96 | avatare recenzii (DR4–DR7) |
| `booking` | 640×820 | lângă formularul de programare (desktop) |
| `blog-1..3` | 800×560 | articole blog |
| `cta-bg` | 1600×720 | fundalul secțiunii CTA (overlay verde) |

## TODO de completat

Caută `TODO` în cod (`grep -rn TODO lib components`):

- **Contact** (`lib/content.ts` → `CONTACT`): telefon (afișat + link `tel:`), email, adresă, link Google Maps.
- **Social** (`SOCIAL`): linkurile reale Facebook / Instagram / TikTok / YouTube.
- **Program** (`HOURS`): confirmă programul luni–vineri (sâmbătă 9–14 și duminică închis sunt deja setate).
- **Nume medici**: DR1, DR2, DR3 sunt nume de test.
- **Testimoniale**: DR4–DR7 și textele sunt de test — înlocuiește cu recenzii reale, cu acordul pacienților.
- **Formular programare** (`components/Sections2.tsx`): momentan doar afișează mesajul de confirmare; conectează-l la un backend / serviciu de email.
- **Newsletter** (`components/Sections3.tsx`): conectează la Mailchimp / Brevo etc.
- **Pagini legale** (`FOOTER.legal`): Politica de confidențialitate, Termeni și condiții, Cookies.
- **Prețuri / beneficii planuri, articole blog, răspunsuri FAQ**: texte propuse, verifică-le înainte de lansare.

## Verificare efectuată

- Build de producție fără erori TypeScript/ESLint.
- Capturi la 1440 / 1024 / 768 / 390 px: fără erori în consolă, fără scroll orizontal.
- Lighthouse (local): Accesibilitate 100, Best Practices 100, SEO 100. FCP 0,8 s, TBT ~120 ms, CLS 0.
  Scorul de Performanță nu a putut fi calculat în container: Chromium-ul headless de acolo nu raportează LCP stabil
  (iar placeholderele gri sunt excluse din LCP de Chrome). Rulează Lighthouse din Chrome după ce pui fotografiile reale.
- Acordeon FAQ, slider, formular și ancore testate și în varianta servită dintr-un subfolder.

## Pași rămași: comparația cu șablonul

Șablonul de referință `astra-template-plum.vercel.app` **nu a fost accesibil** din mediul de build (domeniu blocat de
rețea). De aceea analiza pixel-cu-pixel (stiluri computate, diff vizual) **nu s-a făcut**: valorile din `SPEC.md` sunt
cele implementate, nu cele măsurate. Când domeniul e permis, se rulează `scripts/screenshots.mjs` pe ambele URL-uri și se
ajustează tokenii din `tailwind.config.ts` și textele din `lib/content.ts` (inclusiv cele 5 întrebări FAQ din șablon).
