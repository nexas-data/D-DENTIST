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
python3 scripts/photos.py                                        # decupează/optimizează fotografiile din photos/ în public/images
node scripts/illustrations.mjs                                   # regenerează ilustrațiile (doar sloturile fără fotografie)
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

## Animații la scroll (`components/motion.tsx`)

Preluate ca idee din șablonul Klaas (Webflow) și adaptate la D DENT:
- **Titluri cu mască**: fiecare titlu urcă cuvânt cu cuvânt dintr-o mască (`SplitHeading`); titlul din hero se animă la încărcare.
- **Cortină + zoom pe imagini**: o cortină albastră se retrage, iar fotografia face zoom-out 1.3 → 1 (`CurtainImage`): misiune, despre noi, echipă, programare, FAQ, blog.
- **Apariții în cascadă**: cardurile de servicii, prețuri, blog, FAQ și testimoniale apar unul după altul (`RevealGroup`).
- **Hover pe echipă**: eticheta cu numele medicului devine albastră.

**Secțiunea Servicii** (refăcută): pe desktop, o fotografie fixă (sticky) în stânga se schimbă cu efect de cortină, iar
în dreapta serviciile sunt rânduri mari numerotate 01–06; rândul din mijlocul ecranului devine activ (și la hover).
Pe mobil fiecare serviciu are fotografia lui. Pozele sunt în `SERVICE_ITEMS[].image` din `lib/content.ts`.

Patru efecte mai neobișnuite:
1. **Textul misiunii se „aprinde”** cuvânt cu cuvânt, legat de poziția scroll-ului (`ScrollHighlight`).
2. **Banda video se lărgește** de la îngust la toată lățimea și colțurile se îndreaptă, cu parallax pe imagine (`ExpandOnScroll`).
3. **Slider-ul înainte/după se mișcă singur** o dată când intră în ecran (stânga → dreapta → centru), ca invitație; se oprește la prima atingere.
4. **Coloanele de testimoniale alunecă în sensuri opuse** la scroll (doar pe ecrane ≥ 1024 px).

Toate respectă setarea „reduce motion” a sistemului (animațiile se dezactivează).

## Imagini (`public/images`)

**Fotografii ale clinicii** (originalele în `photos/`, decupate și optimizate cu `python3 scripts/photos.py`):

| Slot | Fotografie |
|---|---|
| Carusel hero 01–04 | cabinet, unit cu piese de mână, model dentar, tavă cu instrumente |
| Misiune (2 imagini) | radiografie panoramică, cărucior cu instrumente sterilizate |
| Despre noi | kit de igienă (clepsidră + model dentar), decupaj vertical |
| Banda video | recepția D DENT |
| Programare | cabinetul (decupaj vertical) |
| FAQ | unitul cu piese de mână (decupaj vertical) |
| Blog | kit de igienă, radiografie, model dentar |
| Slider înainte/după | `photos/zambet.jpg`: „după” = fotografia; „înainte” = aceeași fotografie cu dinții îngălbeniți automat (simulare, mască pe conturul gurii) |

Pentru a schimba o fotografie: pune fișierul în `photos/` și editează lista `SLOTS` din `scripts/photos.py`
(sursă, raport, centrul decupajului), apoi rulează scriptul.

**Ilustrații vectoriale** (`node scripts/illustrations.mjs`) rămân doar unde nu există fotografie:
portretele abstracte ale echipei și ale pacienților, semnătura și logo-urile
partenerilor. Scriptul sare peste sloturile care au deja `.jpg`. Nicio imagine nu provine din șablon.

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
- **Fotografii echipă**: portretele abstracte se înlocuiesc cu fotografii reale ale medicilor.
- **Înainte/după**: imaginea „înainte” e o simulare; ideal, un caz real al clinicii (cu acordul pacientului). Fotografia sursă are 827 px lățime — o versiune mai mare ar fi mai clară pe desktop.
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

## Pagini legale

- `confidentialitate.html`, `cookies.html`, `termeni.html` (sursa: `app/confidentialitate`, `app/cookies`, `app/termeni`), cu machetă comună în `components/LegalPage.tsx`.
- Datele firmei (denumire, CUI, Reg. Com., aviz CMSR, email GDPR etc.) sunt **date de test** în `lib/legal.ts`. Caută „TODO”.
- Pe pagina principală: text de informare și link la formularul de programare, notă la „Note suplimentare”, bifă de consimțământ la newsletter, date de identificare și link ANPC – SAL în subsol, mențiunea „imagine ilustrativă” la înainte/după, link la termeni la prețuri.
- Auditul complet: `docs/AUDIT-LEGAL.md`. Textele trebuie verificate juridic înainte de lansare.
