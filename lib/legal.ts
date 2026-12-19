// Date juridice ale clinicii, folosite în subsol și în paginile legale.
// Toate valorile de mai jos sunt DATE DE TEST — caută „TODO” și înlocuiește-le cu cele reale.
import { CONTACT } from './content';

export const COMPANY = {
  legalName: 'D DENT SRL', // TODO: denumirea juridică exactă (SRL sau Cabinet Medical Individual)
  cui: 'RO00000000', // TODO: CUI / CIF
  regCom: 'J40/0000/2020', // TODO: nr. Registrul Comerțului (sau nr. din Registrul unic al cabinetelor medicale, pentru CMI)
  capital: '200 lei', // TODO: capital social (doar pentru SRL)
  seat: `${CONTACT.addressLine1}, ${CONTACT.addressLine2}`, // TODO: sediul social, dacă diferă de adresa clinicii
  cmsr: 'Aviz CMSR nr. 0000/2020', // TODO: nr. avizului / certificatului de înregistrare la Colegiul Medicilor Stomatologi din România
  dsp: 'Autorizație sanitară de funcționare nr. 0000/2020', // TODO: autorizația DSP
  privacyEmail: 'gdpr@ddent.ro', // TODO: email dedicat protecției datelor
  county: 'București', // TODO: județul clinicii (pentru Comisariatul Județean pentru Protecția Consumatorilor)
  hosting: 'furnizorul de găzduire a site-ului', // TODO: numele firmei de găzduire și țara serverelor
  formService: 'serviciul de email prin care primim cererile din formular', // TODO: ex. Resend, Formspree
  newsletterService: 'platforma de newsletter', // TODO: ex. Brevo, Mailchimp
  updated: '19 decembrie 2026', // TODO: data publicării finale
};

// Linkuri către paginile legale (fișiere .html, ca să funcționeze pe orice găzduire statică)
export const LEGAL_LINKS = {
  home: 'index.html',
  privacy: 'confidentialitate.html',
  cookies: 'cookies.html',
  terms: 'termeni.html',
  anpcSal: 'https://anpc.ro/ce-este-sal/',
  anpc: 'https://anpc.ro',
  anspdcp: 'https://www.dataprotection.ro',
};
