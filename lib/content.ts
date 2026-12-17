// Tot conținutul vizibil al site-ului D DENT, într-un singur loc.
// Caută "TODO" pentru datele care trebuie înlocuite cu cele reale.

export const BRAND = 'D DENT';

export const CONTACT = {
  phoneDisplay: '+40 700 000 000', // TODO: numărul real de telefon (afișat)
  phoneHref: 'tel:+40700000000', // TODO: numărul real de telefon (link)
  email: 'contact@ddent.ro', // TODO: adresa reală de email
  address: 'Str. Exemplu nr. 1, București', // TODO: adresa reală a clinicii
  mapUrl: 'https://maps.google.com', // TODO: link Google Maps către clinică
};

export const SOCIAL = [
  { label: 'Facebook', href: 'https://facebook.com' }, // TODO: pagina reală de Facebook
  { label: 'Instagram', href: 'https://instagram.com' }, // TODO: contul real de Instagram
  { label: 'TikTok', href: 'https://tiktok.com' }, // TODO: contul real de TikTok
  { label: 'YouTube', href: 'https://youtube.com' }, // TODO: canalul real de YouTube
];

export const HOURS = [
  { day: 'Luni – Vineri', time: '9:00 – 19:00' }, // TODO: confirmă programul din timpul săptămânii
  { day: 'Sâmbătă', time: '9:00 – 14:00' },
  { day: 'Duminică', time: 'Închis' },
];

export const NAV = [
  { label: 'Acasă', href: '#acasa' },
  { label: 'Despre noi', href: '#despre' },
  { label: 'Servicii', href: '#servicii' },
  { label: 'Echipă', href: '#echipa' },
  { label: 'Prețuri', href: '#preturi' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

export const HERO = {
  eyebrow: 'EXCELENȚĂ ÎN STOMATOLOGIE DIN 2010',
  title: 'Zâmbete sănătoase, încredere deplină',
  subtitle:
    'La D DENT îmbinăm tehnologia modernă cu o abordare blândă și profesionistă, pentru ca fiecare vizită să fie confortabilă, iar zâmbetul tău să rămână sănătos pe viață.',
  primary: 'Programează-te',
  badge: '10K+ pacienți mulțumiți',
};

export const MISSION = {
  eyebrow: 'AVEM GRIJĂ DE FIECARE ZÂMBET',
  text:
    'Credem că fiecare vizită la dentist trebuie să fie o experiență confortabilă, modernă și fără stres. De aceea am construit o clinică în care tehnologia de ultimă generație întâlnește grija autentică pentru fiecare pacient.',
  name: 'DR1',
  role: 'Fondator D DENT',
};

export const ABOUT = {
  eyebrow: 'DESPRE NOI',
  title: 'Sănătatea ta, prioritatea noastră',
  paragraphs: [
    'De peste 15 ani, echipa D DENT oferă îngrijire stomatologică completă pentru întreaga familie, de la controale de rutină până la tratamente complexe de reabilitare orală.',
    'Ascultăm, explicăm fiecare pas și construim împreună cu tine un plan de tratament adaptat nevoilor, ritmului și bugetului tău.',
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
};

export const SERVICES = {
  eyebrow: 'SERVICIILE NOASTRE',
  title: 'Îngrijire completă pentru un zâmbet mai sănătos',
  items: [
    { title: 'Stomatologie estetică', text: 'Fațete, conturare și reabilitări estetice care îți redau un zâmbet armonios și natural.', image: 'images/service-1.svg' },
    { title: 'Implanturi dentare', text: 'Soluții durabile și sigure pentru înlocuirea dinților lipsă, cu aspect și funcție naturale.', image: 'images/service-2.svg' },
    { title: 'Urgențe stomatologice', text: 'Intervenții rapide pentru dureri, fracturi sau infecții, atunci când ai cea mai mare nevoie.', image: 'images/service-3.svg' },
    { title: 'Ortodonție', text: 'Aparate dentare clasice și alignere transparente pentru dinți aliniați și o mușcătură corectă.', image: 'images/service-4.svg' },
    { title: 'Prevenție', text: 'Controale periodice, igienizări profesionale și sfaturi personalizate pentru dinți sănătoși.', image: 'images/service-5.svg' },
    { title: 'Albire dentară', text: 'Tratamente de albire sigure și eficiente, realizate în cabinet sau acasă, sub supraveghere.', image: 'images/service-6.svg' },
  ],
  cta: 'Află mai multe',
};

export const MARQUEE = 'Grijă pentru tine, mereu';

export const TEAM = {
  eyebrow: 'ECHIPA NOASTRĂ',
  title: 'Experții din spatele zâmbetului tău',
  cta: 'Vezi toți membrii',
  members: [
    { name: 'DR1', role: 'Medic primar', image: 'images/team-1.svg' },
    { name: 'DR2', role: 'Fondator și medic', image: 'images/team-2.svg' },
    { name: 'DR3', role: 'Specialist în ortodonție', image: 'images/team-3.svg' },
  ],
};

// Nume de test (DR4–DR7) — TODO: înlocuiește cu recenzii reale, cu acordul pacienților.
export const TESTIMONIALS = {
  eyebrow: 'TESTIMONIALE',
  title: 'Zâmbete care vorbesc de la sine',
  cta: 'Citește mai multe recenzii',
  items: [
    { name: 'DR4', role: 'Pacient', image: 'images/testimonial-1.svg', text: 'Text de test pentru recenzie. Înlocuiește-l cu o recenzie reală a unui pacient D DENT.' },
    { name: 'DR5', role: 'Pacient', image: 'images/testimonial-2.svg', text: 'Text de test pentru recenzie. Înlocuiește-l cu o recenzie reală a unui pacient D DENT.' },
    { name: 'DR6', role: 'Pacient', image: 'images/testimonial-3.svg', text: 'Text de test pentru recenzie. Înlocuiește-l cu o recenzie reală a unui pacient D DENT.' },
    { name: 'DR7', role: 'Pacient', image: 'images/testimonial-4.svg', text: 'Text de test pentru recenzie. Înlocuiește-l cu o recenzie reală a unui pacient D DENT.' },
  ],
};

export const BOOKING = {
  eyebrow: 'PROGRAMEAZĂ-TE',
  title: 'Zâmbete sănătoase încep aici',
  text: 'Completează formularul, iar echipa noastră te va contacta pentru confirmarea programării.',
  times: ['9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
  privacy: 'Sunt de acord cu prelucrarea datelor personale conform Politicii de confidențialitate.',
  submit: 'Trimite programarea',
  success: 'Mulțumim! Am primit cererea ta și te vom contacta în curând pentru confirmare.',
};

export const PRICING = {
  eyebrow: 'PLANURI DE PREȚ',
  title: 'Pachete simple, fără costuri ascunse',
  plans: [
    {
      name: 'Plan de bază', price: '199', featured: false,
      desc: 'Îngrijirea esențială pentru un zâmbet sănătos.',
      features: ['2 controale pe an', '1 igienizare profesională pe an', 'Radiografie digitală', 'Consultanță de igienă orală', '10% reducere la tratamente'],
    },
    {
      name: 'Plan familie', price: '499', featured: true,
      desc: 'Protecție completă pentru toți membrii familiei.',
      features: ['Până la 4 membri ai familiei', '2 controale pe an / membru', '2 igienizări pe an / membru', 'Sigilări pentru copii', '15% reducere la tratamente'],
    },
    {
      name: 'Plan premium', price: '899', featured: false,
      desc: 'Experiența completă, cu prioritate și beneficii extinse.',
      features: ['Controale nelimitate', 'Igienizări trimestriale', 'Albire dentară anuală', 'Programări prioritare', '20% reducere la tratamente'],
    },
  ],
  terms: 'Se aplică termeni și condiții',
  cta: 'Alege planul',
  custom: 'Ai nevoie de un plan personalizat?',
  customLink: 'Contactează-ne',
};

export const BLOG = {
  eyebrow: 'BLOG ȘI NOUTĂȚI',
  title: 'Informații, povești și noutăți',
  cta: 'Vezi toate articolele',
  posts: [
    { title: '5 obiceiuri simple pentru dinți sănătoși', date: '12 noiembrie 2026', read: '4 min de citit', excerpt: 'Câteva gesturi zilnice pot face o diferență uriașă pentru sănătatea ta orală pe termen lung.', image: 'images/blog-1.svg' },
    { title: 'Implant sau punte dentară: ce alegi?', date: '28 octombrie 2026', read: '6 min de citit', excerpt: 'Comparăm cele două soluții de înlocuire a dinților lipsă, cu avantajele și limitele fiecăreia.', image: 'images/blog-2.svg' },
    { title: 'Prima vizită a copilului la dentist', date: '9 octombrie 2026', read: '5 min de citit', excerpt: 'Cum pregătești copilul pentru o primă vizită fără teamă și de ce contează să începi devreme.', image: 'images/blog-3.svg' },
  ],
};

export const FAQ = {
  eyebrow: 'ÎNTREBĂRI FRECVENTE',
  title: 'Răspunsuri la întrebările tale',
  items: [
    { q: 'Cât de des ar trebui să merg la un control stomatologic?', a: 'Recomandăm un control și o igienizare profesională la fiecare șase luni. Medicul poate recomanda o frecvență diferită în funcție de nevoile tale.' },
    { q: 'Acceptați asigurări de sănătate?', a: 'Colaborăm cu mai mulți asigurători privați. Contactează-ne înainte de programare și îți confirmăm dacă polița ta este acceptată.' },
    { q: 'Ce fac în cazul unei urgențe stomatologice?', a: 'Sună-ne imediat. Rezervăm zilnic intervale pentru urgențe, astfel încât să te putem vedea cât mai repede posibil.' },
    { q: 'Albirea dentară este sigură?', a: 'Da. Albirea realizată sub supravegherea medicului folosește produse profesionale și protocoale care protejează smalțul și gingiile.' },
    { q: 'Oferiți tratamente pentru copii?', a: 'Da. Echipa noastră are experiență în stomatologie pediatrică și creează un mediu prietenos, în care cei mici se simt în siguranță.' },
  ],
};

export const CTA = {
  eyebrow: 'ÎNCEPE ASTĂZI',
  title: 'Pregătit să îți transformi zâmbetul?',
  text: 'Fă primul pas spre un zâmbet sănătos și luminos. Programează o consultație, iar noi ne ocupăm de restul.',
  button: 'Programează-te acum',
};

export const FOOTER = {
  about: 'Clinică stomatologică modernă, dedicată îngrijirii blânde și profesioniste pentru întreaga familie.',
  social: 'Ne găsești și pe',
  columns: [
    { title: 'Linkuri rapide', links: NAV.slice(1) },
    { title: 'Servicii', links: SERVICES.items.map((s) => ({ label: s.title, href: '#servicii' })) },
  ],
  newsletterTitle: 'Newsletter',
  newsletterText: 'Primește sfaturi de îngrijire și noutăți de la D DENT.',
  newsletterButton: 'Abonează-te',
  newsletterSuccess: 'Mulțumim pentru abonare!',
  legal: [
    { label: 'Politica de confidențialitate', href: '#' }, // TODO: pagina reală
    { label: 'Termeni și condiții', href: '#' }, // TODO: pagina reală
    { label: 'Politica de cookies', href: '#' }, // TODO: pagina reală
  ],
};
