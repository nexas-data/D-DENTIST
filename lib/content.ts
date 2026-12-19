// Tot conținutul vizibil al site-ului D DENT, într-un singur loc.
// Caută "TODO" pentru datele care trebuie înlocuite cu cele reale.

export const BRAND = 'D DENT';

export const CONTACT = {
  phoneDisplay: '(021) 000 0000', // TODO: numărul real de telefon (afișat)
  phoneHref: 'tel:+40210000000', // TODO: numărul real de telefon (link)
  email: 'contact@ddent.ro', // TODO: adresa reală de email
  addressLine1: 'Strada Exemplu nr. 1', // TODO: adresa reală a clinicii (rândul 1)
  addressLine2: 'București, 010101', // TODO: oraș și cod poștal
  weekdayHours: 'Luni – Vineri: 9:00 – 18:00', // TODO: confirmă programul din timpul săptămânii
};

export const SOCIAL = {
  facebook: 'https://facebook.com', // TODO: pagina reală de Facebook
  instagram: 'https://instagram.com', // TODO: contul real de Instagram
  twitter: 'https://x.com', // TODO: contul real de X / Twitter
  linkedin: 'https://linkedin.com', // TODO: pagina reală de LinkedIn
};

export const HOURS = [CONTACT.weekdayHours, 'Sâmbătă: 9:00 – 14:00', 'Duminică: Închis'];

export const SERVICE_ITEMS = [
  { title: 'Stomatologie estetică', image: 'images/hero/home-marquee/02.jpg', icon: 'sparkle', text: 'Transformă-ți zâmbetul cu fațete, bonding și reabilitări estetice create special pentru tine.' },
  { title: 'Implanturi dentare', image: 'images/clinic/white-tablet-computer.jpg', icon: 'kit', text: 'Soluție permanentă de înlocuire a dinților, care arată, se simte și funcționează ca dinții naturali.' },
  { title: 'Urgențe stomatologice', image: 'images/hero/home-marquee/01.jpg', icon: 'kit', text: 'Ajutor rapid în urgențe dentare: dureri puternice, dinți fracturați și alte probleme urgente.' },
  { title: 'Ortodonție', image: 'images/hero/home-marquee/03.jpg', icon: 'smiley', text: 'Îndreaptă-ți dinții cu aparate dentare moderne sau alignere transparente, pentru un zâmbet perfect și sănătos.' },
  { title: 'Prevenție', image: 'images/blog/healthy-teeth.jpg', icon: 'shield', text: 'Igienizări, controale și screeninguri regulate care îți păstrează zâmbetul sănătos și previn problemele viitoare.' },
  { title: 'Albire dentară', image: 'images/comparisons/compare-after.jpg', icon: 'sun', text: 'Tratamente profesionale de albire pentru un zâmbet mai luminos și mai încrezător, într-o singură vizită.' },
] as const;

export const NAV = {
  links: [
    { label: 'Acasă', href: '#acasa' },
    { label: 'Despre noi', href: '#despre' },
  ],
  services: { label: 'Servicii', items: [{ label: 'Toate serviciile', href: '#servicii' }, ...SERVICE_ITEMS.map((s) => ({ label: s.title, href: '#servicii' }))] },
  pages: {
    label: 'Pagini',
    items: [
      { label: 'Echipă', href: '#echipa' },
      { label: 'Testimoniale', href: '#testimoniale' },
      { label: 'Prețuri', href: '#preturi' },
      { label: 'Blog', href: '#blog' },
      { label: 'Întrebări frecvente', href: '#faq' },
    ],
  },
  contact: { label: 'Contact', href: '#contact' },
  cta: 'Programează-te',
};

const HERO_ALTS = ['Cabinetul stomatologic D DENT', 'Unit dentar cu piese de mână', 'Model dentar și periuță de dinți', 'Tavă cu instrumente stomatologice'];

export const HERO = {
  eyebrow: 'EXCELENȚĂ ÎN STOMATOLOGIE DIN 2010',
  title: 'Zâmbete sănătoase, încredere deplină',
  subtitle: 'Oferim îngrijire stomatologică modernă, blândă și profesionistă, gândită să îți păstreze zâmbetul luminos și sănătos.',
  primary: 'Programează-te',
  images: [1, 2, 3, 4].map((n) => ({ src: `images/hero/home-marquee/0${n}.jpg`, alt: HERO_ALTS[n - 1] })),
};

export const MISSION = {
  eyebrow: 'AVEM GRIJĂ DE FIECARE ZÂMBET',
  text: 'Misiunea noastră este să facem îngrijirea dentară confortabilă, modernă și fără stres — ca să te simți încrezător de fiecare dată când zâmbești.',
  name: 'DR1',
  role: 'Fondator D DENT',
  avatar: 'images/team/dr-james.svg',
  signature: 'images/signature.svg',
  images: [
    { src: 'images/clinic/white-tablet-computer.jpg', alt: 'Radiografie dentară panoramică pe negatoscop' },
    { src: 'images/clinic/checking-woman-teeth.jpg', alt: 'Cărucior cu instrumente sterilizate lângă scaunul stomatologic' },
  ],
};

export const ABOUT = {
  eyebrow: 'DESPRE NOI',
  title: 'Sănătatea ta, prioritatea noastră',
  paragraphs: [
    'Credem că oricine merită acces la îngrijire de calitate, care se potrivește firesc stilului său de viață. De aceea îmbinăm tehnologia modernă cu o abordare plină de grijă, pentru servicii medicale mereu la îndemână.',
    'Cu ani de experiență și o echipă de profesioniști dedicați, oferim sprijin complet — de la prevenție la tratamente de specialitate — pentru ca tu și familia ta să fiți sănătoși, fericiți și încrezători.',
  ],
  points: [
    'Acces la îngrijire oricând',
    'Planuri de sănătate personalizate',
    'Focus pe bunăstare completă',
    'Echipă medicală de experți',
    'Tehnologie avansată',
    'Îngrijire adaptată familiei',
  ],
  cta: 'Află mai multe',
  stats: [
    { value: 15, suffix: '+', label: 'Ani de experiență' },
    { value: 10, suffix: 'K+', label: 'Pacienți mulțumiți' },
    { value: 98, suffix: '%', label: 'Rată de satisfacție' },
  ],
  image: { src: 'images/clinic/dental-tool.jpg', alt: 'Model dentar și clepsidră pentru periajul de două minute' },
};

export const SERVICES = {
  eyebrow: 'SERVICIILE NOASTRE',
  title: 'Îngrijire completă pentru un zâmbet mai sănătos',
  cta: 'Află mai multe',
  items: SERVICE_ITEMS,
  link: 'Află mai multe',
  video: {
    title: 'Grijă pentru tine, mereu',
    image: 'images/clinic/video-thumbnail.jpg',
    alt: 'Recepția clinicii D DENT',
    url: '', // TODO: adaugă linkul videoclipului de prezentare (ex. YouTube embed)
  },
};

export const TEAM = {
  eyebrow: 'ECHIPA NOASTRĂ',
  title: 'Experții din spatele zâmbetului tău',
  cta: 'Vezi toți membrii',
  members: [
    { name: 'DR1', role: 'Medic primar', image: 'images/team/dr-emily.svg' },
    { name: 'DR2', role: 'Fondator și medic', image: 'images/team/dr-james.svg' },
    { name: 'DR3', role: 'Specialist în ortodonție', image: 'images/team/dr-sophia.svg' },
  ],
};

// Nume și texte de test (DR4–DR7) — TODO: înlocuiește cu recenzii reale, cu acordul pacienților.
export const TESTIMONIALS = {
  eyebrow: 'TESTIMONIALE',
  title: 'Zâmbete care vorbesc de la sine',
  text: 'Fiecare zâmbet pe care îl redăm spune o poveste despre încredere, confort și rezultate durabile — reflexia grijii, dedicării și atenției pe care le oferim fiecărui pacient care ne trece pragul.',
  cta: 'Citește mai multe recenzii',
  columns: [
    [
      { name: 'DR4', role: 'Pacient', image: 'images/testimonials/sarah.svg', text: 'Text de test pentru recenzie. Înlocuiește-l cu o recenzie reală a unui pacient D DENT, scrisă cu acordul acestuia.' },
      { name: 'DR5', role: 'Pacient', image: 'images/testimonials/michael.svg', text: 'Text de test pentru recenzie. Înlocuiește-l cu o recenzie reală a unui pacient D DENT, scrisă cu acordul acestuia.' },
    ],
    [
      { name: 'DR6', role: 'Pacient', image: 'images/testimonials/emily.svg', text: 'Text de test pentru recenzie. Înlocuiește-l cu o recenzie reală a unui pacient D DENT, scrisă cu acordul acestuia.' },
      { name: 'DR7', role: 'Pacient', image: 'images/testimonials/david.svg', text: 'Text de test pentru recenzie. Înlocuiește-l cu o recenzie reală a unui pacient D DENT, scrisă cu acordul acestuia.' },
    ],
  ],
  trusted: 'Pacienți și familii din toată comunitatea au încredere în noi',
  // TODO: înlocuiește cu logo-urile partenerilor reali (asigurători, laboratoare etc.)
  logos: ['wellix', 'nuvia', 'wellora', 'oralis', 'truvia', 'medora'].map((n, i) => ({ src: `images/logos/${n}.svg`, alt: `Partener ${i + 1}` })),
};

export const COMPARISON = {
  before: { src: 'images/comparisons/compare-before.jpg', alt: 'Zâmbet înainte de albirea dentară' },
  after: { src: 'images/comparisons/compare-after.jpg', alt: 'Zâmbet după albirea dentară' },
  // TODO: dacă înlocuiești cu fotografia reală a unui pacient (cu acordul lui scris), poți elimina mențiunea
  note: 'Imagine ilustrativă (simulare). Rezultatele diferă de la pacient la pacient.',
};

export const BOOKING = {
  eyebrow: 'PROGRAMEAZĂ-TE',
  title: 'Zâmbete sănătoase încep aici',
  text: 'Programează-te în doar câteva clicuri. Echipa noastră este pregătită să îți ofere îngrijire personalizată, care îți menține dinții și gingiile în formă maximă.',
  image: { src: 'images/clinic/dentist-checking.jpg', alt: 'Cabinetul stomatologic D DENT' },
  labels: { name: 'Nume complet', phone: 'Telefon', email: 'Adresă de email', service: 'Serviciu', date: 'Data preferată', time: 'Ora preferată', notes: 'Note suplimentare', optional: '(opțional)' },
  placeholders: { name: 'Ion Popescu', phone: '07xx xxx xxx', email: 'ion@exemplu.ro', service: 'Alege un serviciu', time: 'Alege ora', notes: 'Orice nelămurire sau cerință specifică...' },
  times: ['9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
  submit: 'Programează-te',
  privacyBefore: 'Am citit',
  privacyLink: 'Nota de informare privind prelucrarea datelor',
  privacyAfter: 'și înțeleg că datele mele vor fi folosite pentru a fi contactat în legătură cu programarea.',
  notesHint: 'Te rugăm să nu incluzi detalii medicale sensibile; le discutăm la consultație.',
  success: 'Mulțumim! Am primit cererea ta și te vom contacta în curând pentru confirmare.',
};

export const PRICING = {
  eyebrow: 'PLANURI DE PREȚ',
  title: 'Pachete simple, fără costuri ascunse',
  per: '/ lună',
  currency: 'lei',
  included: 'Ce include',
  cta: 'Începe acum',
  terms: '*Se aplică termeni și condiții',
  plans: [
    {
      name: 'Plan de bază', desc: 'Îngrijire esențială pentru o persoană', price: '199', featured: false,
      features: [
        { t: '2 igienizări pe an', ok: true }, { t: 'Radiografii anuale', ok: true }, { t: 'Consultații de bază', ok: true },
        { t: '10% reducere la tratamente', ok: true }, { t: 'Vizite de urgență', ok: false }, { t: 'Proceduri estetice', ok: false },
      ],
    },
    {
      name: 'Plan familie', desc: 'Acoperire completă pentru toată familia', price: '499', featured: true,
      features: [
        { t: '4 igienizări pe an', ok: true }, { t: 'Radiografii anuale', ok: true }, { t: 'Consultații complete', ok: true },
        { t: '20% reducere la tratamente', ok: true }, { t: 'Vizite de urgență', ok: true }, { t: 'Proceduri estetice', ok: false },
      ],
    },
    {
      name: 'Premium', desc: 'Acces complet la toate serviciile stomatologice', price: '899', featured: false,
      features: [
        { t: 'Igienizări nelimitate', ok: true }, { t: 'Imagistică diagnostică completă', ok: true }, { t: 'Consultații complete', ok: true },
        { t: '30% reducere la tratamente', ok: true }, { t: 'Vizite de urgență prioritare', ok: true }, { t: 'Proceduri estetice incluse', ok: true },
      ],
    },
  ],
  custom: 'Ai nevoie de un plan personalizat?',
  customLink: 'Contactează-ne',
};

export const BLOG = {
  eyebrow: 'BLOG ȘI NOUTĂȚI',
  title: 'Informații, povești și noutăți',
  cta: 'Vezi toate articolele',
  posts: [
    { title: '5 sfaturi pentru dinți sănătoși între vizite', date: '15 ian. 2024', read: '5 min de citit', excerpt: 'Află obiceiurile zilnice esențiale care îți păstrează zâmbetul luminos și dinții sănătoși între controalele stomatologice.', image: 'images/blog/healthy-teeth.jpg' },
    { title: 'Beneficiile implanturilor dentare', date: '10 ian. 2024', read: '7 min de citit', excerpt: 'Implanturile dentare oferă o soluție permanentă pentru dinții lipsă. Descoperă de ce ar putea fi alegerea potrivită pentru tine.', image: 'images/blog/dental-implants.jpg' },
    { title: 'Când ar trebui să meargă copilul prima dată la dentist?', date: '5 ian. 2024', read: '4 min de citit', excerpt: 'Îngrijirea dentară timpurie pune bazele unui zâmbet sănătos pe viață. Iată ce trebuie să știe părinții.', image: 'images/blog/pediatric-dentistry.jpg' },
  ],
};

export const FAQ = {
  eyebrow: 'FAQ',
  title: 'Întrebări frecvente',
  image: { src: 'images/clinic/faq-image.jpg', alt: 'Unit dentar cu piese de mână' },
  items: [
    { q: 'Care este programul clinicii?', a: `Suntem deschiși de luni până vineri între 9:00 și 18:00, iar sâmbăta între 9:00 și 14:00. Duminica este închis. Programările de urgență pot fi disponibile și în afara orelor obișnuite.` }, // TODO: confirmă programul
    { q: 'Unde se află clinica?', a: `Ne găsești la ${CONTACT.addressLine1}, ${CONTACT.addressLine2}. Pacienții au loc de parcare gratuit, iar clinica este ușor accesibilă cu transportul în comun.` }, // TODO: adresa și detaliile de parcare
    { q: 'La ce să mă aștept la prima vizită?', a: 'Prima vizită include o examinare completă, radiografii digitale dacă este nevoie și o consultație cu medicul. Discutăm istoricul tău dentar, orice nelămurire, și creăm un plan de tratament personalizat. Vizita durează de obicei 60–90 de minute.' },
    { q: 'Primiți pacienți noi?', a: 'Da, primim mereu cu drag pacienți noi! Tratăm pacienți de toate vârstele, de la copii la seniori. Sună-ne sau folosește formularul de programare online pentru prima ta vizită.' },
    { q: 'Ce tehnologie stomatologică folosiți?', a: 'Folosim tehnologie de ultimă generație, inclusiv radiografii digitale, camere intraorale, stomatologie cu laser și imagistică 3D. Aceste instrumente ne ajută să punem diagnostice mai precise și să oferim tratamente mai confortabile.' },
  ],
};

export const CTA = {
  eyebrow: 'ÎNCEPE ASTĂZI',
  title: 'Pregătit să îți transformi zâmbetul?',
  text: 'Programează-te astăzi și fă primul pas spre un zâmbet mai sănătos și mai încrezător. Echipa noastră este pregătită să te ajute.',
  button: 'Programează-te',
};

export const FOOTER = {
  connect: 'Ne găsești și pe',
  about: 'Îngrijire stomatologică de specialitate într-un mediu confortabil. Oferim servicii dentare complete pentru toată familia.',
  quickLinksTitle: 'Linkuri rapide',
  quickLinks: [
    { label: 'Acasă', href: '#acasa' },
    { label: 'Despre noi', href: '#despre' },
    { label: 'Servicii', href: '#servicii' },
    { label: 'Pagini', href: '#echipa' },
    { label: 'Contact', href: '#contact' },
  ],
  servicesTitle: 'Servicii',
  contactTitle: 'Contact',
  hoursTitle: 'Program',
  newsletterTitle: 'Abonează-te la newsletter',
  newsletterText: 'Primește sfaturi de îngrijire dentară, oferte speciale și noutăți direct în inbox.',
  newsletterPlaceholder: 'Adresa ta de email',
  newsletterSuccess: 'Mulțumim pentru abonare!',
  newsletterConsent: 'Vreau să primesc pe email sfaturi și oferte D DENT. Mă pot dezabona oricând. Detalii în',
  newsletterConsentLink: 'Politica de confidențialitate',
  anpcSal: 'ANPC – SAL',
  copyright: 'D DENT. Toate drepturile rezervate.',
  legal: [
    { label: 'Politica de confidențialitate', href: 'confidentialitate.html' },
    { label: 'Politica de cookie-uri', href: 'cookies.html' },
    { label: 'Termeni și condiții', href: 'termeni.html' },
    { label: 'Hartă site', href: '#' }, // TODO: sitemap real
  ],
};
