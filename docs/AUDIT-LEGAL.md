# Audit legal – site D DENT (GDPR, informații obligatorii, cookie-uri)

Data auditului: 19 decembrie 2026 · Versiunea auditată: site-ul actual (date de test)

> **Atenție:** acesta este un audit tehnic de conformitate, nu consultanță juridică. Textele finale (politici, termeni) trebuie verificate de un avocat sau de un consultant GDPR, mai ales pentru că un cabinet stomatologic prelucrează **date privind sănătatea**, adică date sensibile.

---

## 1. Rezumat

| Zonă | Stare actuală | Prioritate |
|---|---|---|
| Cookie-uri și trackere | ✅ Site-ul **nu setează niciun cookie** și nu încarcă nimic de la terți (verificat în browser). Fonturile sunt găzduite local. | Mică acum. Devine **mare** când adaugi Google Analytics, Meta Pixel, Google Maps sau YouTube. |
| Politica de confidențialitate | ❌ Lipsește (linkul din subsol și cel din formular duc la `#`) | **Mare** |
| Politica de cookie-uri | ❌ Lipsește | Medie |
| Formular de programare | ⚠️ Are bifă nebifată implicit (corect), dar textul și linkul trebuie corectate | **Mare** |
| Newsletter (subsol) | ❌ Colectează email fără informare și fără consimțământ pentru marketing | **Mare** |
| Date de identificare a firmei | ❌ Lipsesc (denumire, CUI, Nr. Reg. Com., sediu, aviz CMSR) | **Mare** |
| Informații ANPC (SAL) | ❌ Lipsesc | Medie |
| Termeni și condiții (abonamente 199/499/899 lei) | ❌ Lipsesc, dar sunt menționați („*Se aplică termeni și condiții”) | **Mare** |
| Publicitate medicală (recenzii, statistici, înainte/după) | ⚠️ Conținut de test. Trebuie să fie real și dovedibil, iar simularea trebuie marcată | **Mare** înainte de lansare |

---

## 2. Legislația aplicabilă

| Act normativ | Ce reglementează pentru site |
|---|---|
| **Regulamentul (UE) 2016/679 (GDPR)** | Informarea persoanelor (art. 13), temeiuri legale (art. 6), date de sănătate (art. 9), drepturi, securitate, împuterniciți (art. 28) |
| **Legea 190/2018** | Aplicarea GDPR în România (inclusiv reguli pentru CNP și date de sănătate) |
| **Legea 506/2004** (comunicații electronice), art. 4 alin. (5)–(6) și art. 12 | Consimțământ prealabil pentru cookie-uri neesențiale; consimțământ expres pentru email-uri comerciale |
| **Legea 365/2002** (comerț electronic), art. 5 | Datele de identificare ale furnizorului afișate pe site, inclusiv pentru profesii reglementate |
| **Legea 26/1990**, art. 74 | Denumire, sediu, nr. Reg. Com., CUI pe documentele comerciale (inclusiv site) |
| **OG 21/1992** (protecția consumatorilor) și **Ordinul ANPC 449/2022** | Informare corectă despre prețuri; afișarea informației SAL (soluționarea alternativă a litigiilor) |
| **Legea 363/2007** (practici comerciale incorecte, modificată prin OUG 58/2022 – „Omnibus”) | Recenzii false interzise; obligația de a spune dacă și cum sunt verificate recenziile |
| **Legea 158/2008** (publicitate înșelătoare și comparativă) | Afirmații precum „98% pacienți mulțumiți”, imagini înainte/după |
| **Legea 46/2003** (drepturile pacientului) | Confidențialitatea datelor medicale |
| **Codul deontologic al medicului dentist (CMSR)** | Reguli de publicitate pentru cabinete stomatologice (informare obiectivă, fără promisiuni de rezultat) |

**Notă:** platforma europeană SOL/ODR a fost închisă pe 20 iulie 2025 (Regulamentul (UE) 2024/3228). Linkul și pictograma **SOL nu mai sunt necesare**; rămâne doar **SAL** (ANPC).

---

## 3. Ce trebuie să conțină site-ul

### 3.1. Date de identificare (subsol sau pagină „Despre / Date firmă”)

Conform Legii 365/2002 art. 5 și Legii 26/1990:

- [ ] Denumirea exactă a entității (SRL sau Cabinet Medical Individual – CMI)
- [ ] Sediul social (și adresa punctului de lucru, dacă e diferită)
- [ ] CUI / CIF
- [ ] Nr. de înregistrare la Registrul Comerțului (sau, pentru CMI, nr. din Registrul unic al cabinetelor medicale)
- [ ] Capital social (pentru SRL)
- [ ] Telefon și email de contact
- [ ] **Profesie reglementată:** organismul profesional (**Colegiul Medicilor Stomatologi din România**), titlul profesional, statul în care a fost acordat și trimitere la regulile profesionale (Codul deontologic CMSR)
- [ ] Nr. avizului / certificatului de înregistrare CMSR al cabinetului și autorizația sanitară de funcționare (DSP). Recomandat, nu strict obligatoriu pe site

### 3.2. Politica de confidențialitate (pagină separată, link în subsol și lângă fiecare formular)

Conținut minim conform GDPR art. 13:

- [ ] Operatorul: denumire, sediu, CUI, date de contact
- [ ] Responsabilul cu protecția datelor (DPO), dacă există. Pentru un cabinet mic, desemnarea **nu este de regulă obligatorie** (considerentul 91 GDPR: medicul individual nu prelucrează „pe scară largă”). Clinica trebuie totuși să evalueze și să documenteze decizia
- [ ] Ce date se colectează, pe fiecare canal:
  - **Formular de programare:** nume, telefon, email, serviciul ales, data și ora, note
  - **Newsletter:** email
  - **Telefon și email** trimise direct
  - **Jurnale tehnice ale serverului de găzduire** (adresă IP, browser), dacă există
- [ ] Scopurile și **temeiul legal** pentru fiecare:
  - Programare → art. 6(1)(b) (demersuri înainte de încheierea unui contract), iar pentru datele de sănătate din „serviciu” sau „note” → art. 9(2)(h) (asistență medicală, sub secret profesional)
  - Newsletter → art. 6(1)(a) (consimțământ) și Legea 506/2004 art. 12
  - Securitatea site-ului → art. 6(1)(f) (interes legitim)
- [ ] **Durata de păstrare** pentru fiecare categorie (ex.: cererile de programare neonorate șterse după X luni; newsletter până la dezabonare; fișa medicală conform legislației sanitare)
- [ ] Destinatari și împuterniciți: firma de găzduire, serviciul de email sau formular (ex. Resend, Formspree, Brevo, Mailchimp), programul de gestiune a cabinetului
- [ ] Transferuri în afara SEE (ex. furnizori din SUA), cu garanțiile folosite: EU-US Data Privacy Framework sau clauze contractuale standard
- [ ] Drepturile persoanei: acces, rectificare, ștergere, restricționare, portabilitate, opoziție, retragerea consimțământului, plus cum le exercită (email sau adresă)
- [ ] Dreptul de plângere la **ANSPDCP** (www.dataprotection.ro)
- [ ] Faptul că nu există decizii automate sau profilare
- [ ] Data ultimei actualizări

### 3.3. Politica de cookie-uri și bannerul de consimțământ

**Situația de acum:** verificat în browser, site-ul nu setează cookie-uri, nu folosește localStorage și nu face cereri către alte domenii. **Acum nu e nevoie de banner.** E suficientă o scurtă politică de cookie-uri care spune asta (sau o secțiune în politica de confidențialitate).

**Devine obligatoriu banner cu consimțământ prealabil** (Legea 506/2004 art. 4 alin. 5) imediat ce adaugi:

| Element | Ce face | Cum se implementează corect |
|---|---|---|
| Google Analytics / Tag Manager | cookie-uri de statistică | Se încarcă **doar după „Accept”**; Google Consent Mode v2 |
| Meta Pixel / TikTok Pixel | cookie-uri de marketing | Doar după consimțământ, pe categorie separată |
| Video YouTube (bannerul video din Servicii) | cookie-uri YouTube | `youtube-nocookie.com` **și** încărcare la click („Apasă pentru a reda – se vor încărca servicii YouTube”) |
| Hartă Google Maps | cookie-uri Google | Imagine statică + buton „Încarcă harta”, sau doar după consimțământ |
| Chat online / widget recenzii Google | variabil | Doar după consimțământ |

Reguli pentru banner:

- [ ] Butoanele **„Accept toate”** și **„Refuz toate”** sunt la fel de vizibile, pe primul ecran
- [ ] Nicio categorie bifată implicit (în afară de „strict necesare”)
- [ ] Nimic neesențial nu se încarcă înainte de alegere
- [ ] Alegerea poate fi schimbată oricând (link „Setări cookie-uri” în subsol)
- [ ] Politica de cookie-uri are un tabel: nume cookie, furnizor, scop, durată, categorie

### 3.4. Formularul de programare

Stare actuală: bifă obligatorie, **nebifată implicit** ✅. Text actual: „Sunt de acord cu prelucrarea datelor conform Politicii de confidențialitate” (link `#`).

De corectat:

- [ ] Linkul trebuie să ducă la politica reală
- [ ] Pentru o programare, temeiul nu e de fapt „acordul”, ci demersurile pentru contract, deci formularea corectă e de **informare**. Exemplu: *„Am citit [Nota de informare privind prelucrarea datelor] și înțeleg că datele mele vor fi folosite pentru a mă contacta în legătură cu programarea.”*
- [ ] O notă scurtă sub câmpul „Note suplimentare”: *„Te rugăm să nu incluzi detalii medicale sensibile; le vom discuta la consultație.”* Asta reduce datele de sănătate primite pe canalul web
- [ ] Datele trebuie transmise criptat (HTTPS, inclusiv către serviciul de email sau formular), iar furnizorul trebuie să aibă un acord de prelucrare (DPA, GDPR art. 28)
- [ ] Formularul nu trebuie să ceară CNP (nu îl cere acum ✅)

### 3.5. Newsletterul din subsol

Stare actuală: doar câmp de email și buton. ❌ Nu are informare și nici consimțământ separat.

- [ ] Adaugă o bifă separată, nebifată: *„Vreau să primesc pe email sfaturi și oferte D DENT. Mă pot dezabona oricând.”* și link la politică
- [ ] Recomandat: dublă confirmare prin email (double opt-in), ca dovadă a consimțământului
- [ ] Fiecare email trimis are link de dezabonare
- [ ] Alternativă: dacă nu vei trimite newsletter la lansare, **scoate secțiunea** din subsol

### 3.6. Prețuri și abonamente (199 / 499 / 899 lei pe lună)

- [ ] Pagină **Termeni și condiții** pentru abonamente: ce include exact fiecare plan, durata minimă, modul de plată, reînnoirea, rezilierea și anularea, ce se întâmplă cu serviciile nefolosite
- [ ] Prețul afișat trebuie să fie **prețul final** plătit de pacient (serviciile medicale sunt de regulă scutite de TVA, deci prețul afișat e cel final; de confirmat cu contabilul)
- [ ] Textul „*Se aplică termeni și condiții” trebuie să fie link către acea pagină
- [ ] Butonul „Începe acum” nu trebuie să sugereze o plată online dacă abonamentul se încheie de fapt la clinică
- [ ] Notă: serviciile de asistență medicală sunt excluse din OUG 34/2014 (contracte la distanță), dar regulile generale de protecția consumatorului (OG 21/1992) se aplică în continuare

### 3.7. Informații ANPC

- [ ] În subsol: pictograma sau linkul **ANPC – SAL** (Soluționarea Alternativă a Litigiilor) → https://anpc.ro/ce-este-sal/ (Ordinul ANPC 449/2022)
- [ ] Opțional: link către ANPC (https://anpc.ro) și datele de contact ale CJPC-ului (Comisariatul Județean pentru Protecția Consumatorilor) din județul clinicii
- [ ] SOL **nu** mai este necesar (platforma a fost închisă în iulie 2025)

### 3.8. Publicitate medicală și conținut

Acum e conținut de test, dar la lansare:

- [ ] **Recenziile (DR4–DR7)** trebuie să fie de la pacienți reali, publicate **cu acordul lor scris** (nume, eventual poză). Fără recenzii inventate (Legea 363/2007). Adaugă o mențiune despre cum sunt verificate, ex.: *„Recenzii primite de la pacienții noștri, publicate cu acordul lor.”*
- [ ] **Statisticile „15+ ani / 10K+ pacienți / 98% mulțumiți”** trebuie să poată fi dovedite (ex. 98% dintr-un sondaj real, cu sursă). Altfel scoate-le sau reformulează
- [ ] **Imaginea înainte/după** este acum o **simulare** (dinții îngălbeniți digital). Trebuie fie înlocuită cu o fotografie reală a unui pacient (cu consimțământ scris explicit), fie marcată vizibil: *„Imagine ilustrativă / simulare. Rezultatele diferă de la pacient la pacient.”*
- [ ] Fără promisiuni de rezultat garantat („zâmbet perfect” e acceptabil ca slogan, dar nu „garantăm…”); de verificat cu regulile de publicitate din Codul deontologic CMSR
- [ ] **Fotografiile echipei:** acord de folosire a imaginii de la fiecare medic sau angajat
- [ ] **Logo-urile partenerilor** (acum fictive): doar cu acordul partenerilor reali
- [ ] **Linkurile sociale** sunt acum simple linkuri ✅ (nu încarcă nimic). Păstrează-le așa, fără butoane „Like” sau widget-uri încorporate

### 3.9. Tehnic și organizatoric (în afara paginilor, dar necesar)

- [ ] HTTPS pe domeniul final
- [ ] Găzduire preferabil în UE, cu DPA semnat; menționată în politică
- [ ] Registrul activităților de prelucrare (GDPR art. 30): cabinetul îl ține pentru toate prelucrările, nu doar pentru site
- [ ] Procedură pentru cereri de la pacienți (acces, ștergere): răspuns în maximum 1 lună
- [ ] Procedură pentru incidente: notificare la ANSPDCP în 72 de ore (art. 33)
- [ ] Accesibilitate: Legea 232/2022 (Actul european privind accesibilitatea) are un domeniu limitat și exceptează microîntreprinderile care prestează servicii. Site-ul respectă deja bune practici (contrast, etichete, navigare cu tastatura), dar e recomandat să se urmeze WCAG 2.1 AA

---

## 4. Pagini și elemente de adăugat pe site (listă de lucru)

1. **Pagina „Politica de confidențialitate”** (/confidentialitate)
2. **Pagina „Politica de cookie-uri”** (/cookies), sau o secțiune în politica de confidențialitate
3. **Pagina „Termeni și condiții”** (/termeni), cu abonamentele
4. **Subsol:** date de identificare a firmei, aviz CMSR, link ANPC-SAL, linkuri reale către cele 3 pagini, „Setări cookie-uri” (când va fi cazul)
5. **Formular de programare:** text de informare corectat, link real, notă la „Note suplimentare”
6. **Newsletter:** bifă separată de consimțământ, sau eliminare
7. **Comparație înainte/după:** mențiune „imagine ilustrativă”, sau foto reală cu acord
8. **Banner de cookie-uri:** doar când se adaugă analytics, hartă, video sau pixeli

## 5. Date de la clinică necesare pentru texte

- Denumire juridică, formă (SRL sau CMI), CUI, Nr. Reg. Com., sediu, capital social
- Nr. aviz CMSR și autorizație DSP
- Email dedicat pentru protecția datelor (ex. `gdpr@...`) și dacă există DPO
- Furnizorul de găzduire, serviciul pentru formular și cel pentru newsletter
- Dacă se vor folosi Google Analytics, Meta Pixel, Google Maps, YouTube
- Duratele de păstrare stabilite intern
- Detaliile abonamentelor (ce include, durată, reziliere, plată)
- Județul clinicii (pentru CJPC)
