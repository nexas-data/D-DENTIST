import type { Metadata } from 'next';
import LegalPage, { A, List, Section } from '../../components/LegalPage';
import { CONTACT, PRICING } from '../../lib/content';
import { COMPANY, LEGAL_LINKS } from '../../lib/legal';

export const metadata: Metadata = { title: 'Termeni și condiții – D DENT' };

export default function Page() {
  return (
    <LegalPage title="Termeni și condiții">
      <Section title="1. Despre noi">
        <p>Site-ul este administrat de:</p>
        <List
          items={[
            <><strong>{COMPANY.legalName}</strong>, cu sediul în {COMPANY.seat}</>,
            <>CUI {COMPANY.cui}, Registrul Comerțului {COMPANY.regCom}, capital social {COMPANY.capital}</>,
            <>{COMPANY.cmsr}; {COMPANY.dsp}</>,
            <>Telefon <A href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</A>, email <A href={`mailto:${CONTACT.email}`}>{CONTACT.email}</A></>,
          ]}
        />
        <p>
          Medicii noștri sunt membri ai Colegiului Medicilor Stomatologi din România (CMSR), au titlul profesional de medic stomatolog, obținut în România,
          și respectă Codul deontologic al medicului dentist, disponibil pe site-ul CMSR.
        </p>
      </Section>

      <Section title="2. Folosirea site-ului">
        <p>
          Informațiile de pe site au caracter general și nu înlocuiesc consultația medicală. Planul de tratament se stabilește doar după examinarea ta de către
          medic. Rezultatele tratamentelor diferă de la pacient la pacient.
        </p>
        <p>Imaginea de tip „înainte și după” de pe pagina principală este ilustrativă (simulare) și nu reprezintă rezultatul tratamentului unui pacient anume.</p>
        <p>Textele, fotografiile și elementele grafice ale site-ului aparțin D DENT și nu pot fi copiate fără acordul nostru.</p>
      </Section>

      <Section title="3. Programări online">
        <List
          items={[
            'Formularul de programare trimite o cerere, nu o programare confirmată. Programarea devine fermă doar după ce te contactăm și confirmăm data și ora.',
            'Dacă nu mai poți ajunge, te rugăm să ne anunți cu cel puțin 24 de ore înainte.', // TODO: confirmați regula de anulare
            'Pentru urgențe, sună-ne direct la telefon.',
          ]}
        />
      </Section>

      <Section title="4. Abonamente">
        {/* TODO: toate condițiile de mai jos sunt de test — completați cu regulile reale ale abonamentelor */}
        <p>Abonamentele afișate pe site sunt:</p>
        <List items={PRICING.plans.map((p) => <><strong>{p.name}</strong> – {p.price} {PRICING.currency} {PRICING.per}: {p.features.filter((f) => f.ok).map((f) => f.t.toLowerCase()).join(', ')}.</>)} />
        <List
          items={[
            'Prețurile afișate sunt finale. Serviciile medicale sunt scutite de TVA.',
            'Abonamentul se încheie la clinică, pe bază de contract scris; site-ul nu preia plăți online.',
            'Durata minimă a abonamentului este de 12 luni, cu plată lunară.',
            'Abonamentul se reînnoiește doar cu acordul tău.',
            'Poți rezilia abonamentul cu un preaviz de 30 de zile, printr-o cerere scrisă la clinică sau pe email.',
            'Serviciile incluse și nefolosite într-o lună nu se reportează și nu se rambursează.',
            'Reducerile la tratamente se aplică la tarifele din lista de prețuri a clinicii, valabilă la data tratamentului.',
          ]}
        />
      </Section>

      <Section title="5. Reclamații și soluționarea litigiilor">
        <p>
          Pentru orice nemulțumire, scrie-ne la <A href={`mailto:${CONTACT.email}`}>{CONTACT.email}</A>. Îți răspundem în cel mult 30 de zile.
        </p>
        <p>
          Ca și consumator, poți apela la Autoritatea Națională pentru Protecția Consumatorilor (<A href={LEGAL_LINKS.anpc}>anpc.ro</A>), inclusiv la
          Comisariatul pentru Protecția Consumatorilor {COMPANY.county}, sau la procedura de soluționare alternativă a litigiilor (
          <A href={LEGAL_LINKS.anpcSal}>ANPC – SAL</A>).
        </p>
      </Section>

      <Section title="6. Date personale">
        <p>
          Modul în care prelucrăm datele tale este descris în <A href={LEGAL_LINKS.privacy}>Politica de confidențialitate</A> și în{' '}
          <A href={LEGAL_LINKS.cookies}>Politica de cookie-uri</A>.
        </p>
      </Section>

      <Section title="7. Legea aplicabilă">
        <p>Acești termeni sunt guvernați de legea română. Putem actualiza termenii; versiunea în vigoare este cea publicată pe această pagină.</p>
      </Section>
    </LegalPage>
  );
}
