import type { Metadata } from 'next';
import LegalPage, { A, List, Section, Table } from '../../components/LegalPage';
import { COMPANY, LEGAL_LINKS } from '../../lib/legal';

export const metadata: Metadata = { title: 'Politica de cookie-uri – D DENT' };

export default function Page() {
  return (
    <LegalPage title="Politica de cookie-uri">
      <Section title="1. Ce sunt cookie-urile">
        <p>
          Cookie-urile sunt fișiere mici pe care un site le salvează în browserul tău. Tehnologii asemănătoare sunt stocarea locală (localStorage) sau
          pixelii de urmărire. În această politică le numim pe toate „cookie-uri”.
        </p>
      </Section>

      <Section title="2. Ce cookie-uri folosim">
        <p>
          <strong>În prezent, site-ul D DENT nu folosește niciun cookie</strong> și nu stochează nimic în browserul tău. Fonturile și imaginile sunt găzduite
          pe serverul nostru, deci vizitarea site-ului nu trimite date către Google, Facebook sau alte companii.
        </p>
        <p>Din acest motiv nu îți afișăm un banner de cookie-uri.</p>
        <p>
          Linkurile către paginile noastre de Facebook, Instagram, LinkedIn și X sunt linkuri simple: nu încarcă nimic până nu dai click. După click, se aplică
          politicile acelor platforme.
        </p>
        {/* TODO: completați tabelul dacă adăugați Google Analytics, Meta Pixel, Google Maps, video YouTube sau un chat online */}
        <Table
          head={['Cookie', 'Furnizor', 'Scop', 'Durată', 'Categorie']}
          rows={[['—', '—', 'Site-ul nu folosește cookie-uri în prezent', '—', '—']]}
        />
      </Section>

      <Section title="3. Dacă vom adăuga cookie-uri">
        <p>Dacă vom folosi pe viitor servicii care setează cookie-uri (statistici de vizitare, hărți, videoclipuri sau marketing):</p>
        <List
          items={[
            'îți vom cere acordul înainte să le încărcăm, printr-un banner cu butoanele „Accept toate” și „Refuz toate”, la fel de vizibile;',
            'cookie-urile care nu sunt strict necesare nu vor fi activate fără acordul tău;',
            'vei putea schimba oricând alegerea, din linkul „Setări cookie-uri” din subsolul site-ului;',
            'vom actualiza tabelul de mai sus cu fiecare cookie, furnizorul, scopul și durata lui.',
          ]}
        />
        <p>Acest lucru este cerut de art. 4 alin. (5) din Legea 506/2004 și de Regulamentul (UE) 2016/679 (GDPR).</p>
      </Section>

      <Section title="4. Cum controlezi cookie-urile din browser">
        <p>
          Poți șterge sau bloca oricând cookie-urile din setările browserului (Chrome, Firefox, Safari, Edge), de obicei în secțiunea „Confidențialitate” sau
          „Setări site”.
        </p>
      </Section>

      <Section title="5. Contact">
        <p>
          Pentru întrebări, scrie-ne la <A href={`mailto:${COMPANY.privacyEmail}`}>{COMPANY.privacyEmail}</A>. Mai multe despre cum prelucrăm datele găsești în{' '}
          <A href={LEGAL_LINKS.privacy}>Politica de confidențialitate</A>.
        </p>
      </Section>
    </LegalPage>
  );
}
