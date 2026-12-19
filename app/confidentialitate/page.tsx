import type { Metadata } from 'next';
import LegalPage, { A, List, Section, Table } from '../../components/LegalPage';
import { CONTACT } from '../../lib/content';
import { COMPANY, LEGAL_LINKS } from '../../lib/legal';

export const metadata: Metadata = { title: 'Politica de confidențialitate – D DENT' };

export default function Page() {
  return (
    <LegalPage title="Politica de confidențialitate">
      <Section title="1. Cine suntem">
        <p>
          Operatorul datelor tale personale este <strong>{COMPANY.legalName}</strong>, cu sediul în {COMPANY.seat}, CUI {COMPANY.cui},
          înregistrată la Registrul Comerțului sub nr. {COMPANY.regCom} („D DENT”, „noi”).
        </p>
        <p>
          Ne poți contacta pentru orice întrebare legată de datele tale la <A href={`mailto:${COMPANY.privacyEmail}`}>{COMPANY.privacyEmail}</A>,
          la telefon <A href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</A> sau prin poștă, la adresa sediului.
        </p>
        {/* TODO: dacă desemnați un responsabil cu protecția datelor (DPO), adăugați aici numele și datele lui de contact */}
        <p>
          În prezent nu am desemnat un responsabil cu protecția datelor (DPO), deoarece activitatea cabinetului nu presupune prelucrarea pe scară largă
          a datelor privind sănătatea, în sensul art. 37 din Regulamentul (UE) 2016/679 („GDPR”).
        </p>
      </Section>

      <Section title="2. Ce date colectăm prin acest site și de ce">
        <Table
          head={['De unde', 'Ce date', 'Scop', 'Temei legal']}
          rows={[
            [
              'Formularul de programare',
              'nume, telefon, email, serviciul ales, data și ora preferate, notele tale (opțional)',
              'să te contactăm și să stabilim programarea',
              <>art. 6 alin. (1) lit. b) GDPR – demersuri la cererea ta înainte de încheierea unui contract; pentru informațiile despre sănătate (ex. serviciul ales) – art. 9 alin. (2) lit. h) GDPR</>,
            ],
            [
              'Abonarea la newsletter',
              'adresa de email',
              'să îți trimitem sfaturi de îngrijire dentară, noutăți și oferte',
              <>art. 6 alin. (1) lit. a) GDPR – consimțământul tău, și art. 12 din Legea 506/2004</>,
            ],
            [
              'Telefon sau email trimise direct',
              'datele pe care ni le comunici',
              'să îți răspundem la întrebări',
              <>art. 6 alin. (1) lit. b) sau f) GDPR – demersuri precontractuale sau interesul nostru legitim de a răspunde solicitărilor</>,
            ],
            [
              'Vizitarea site-ului',
              'jurnale tehnice ale serverului: adresa IP, tipul de browser, pagina accesată, data și ora',
              'funcționarea și securitatea site-ului',
              <>art. 6 alin. (1) lit. f) GDPR – interesul legitim de a menține site-ul sigur</>,
            ],
          ]}
        />
        <p>
          Te rugăm să nu incluzi în formular detalii medicale sensibile (diagnostice, tratamente, istoric medical). Le vom discuta direct, la consultație,
          unde sunt protejate de secretul profesional medical. Nu îți cerem CNP-ul prin site.
        </p>
        <p>Datele medicale pe care le oferi la clinică (fișa pacientului) sunt prelucrate separat, conform legislației sanitare, și nu fac obiectul acestui site.</p>
      </Section>

      <Section title="3. Cât timp păstrăm datele">
        {/* TODO: confirmați duratele de păstrare stabilite intern */}
        <List
          items={[
            'Cererile de programare: 6 luni de la data solicitată, dacă nu devii pacient. Dacă devii pacient, datele trec în evidența medicală a cabinetului.',
            'Adresa de email pentru newsletter: până te dezabonezi.',
            'Corespondența prin email sau telefon: 1 an de la ultimul mesaj, dacă nu e necesară mai mult pentru o relație contractuală.',
            'Jurnalele tehnice ale serverului: cel mult 30 de zile.',
          ]}
        />
      </Section>

      <Section title="4. Cui transmitem datele">
        <p>Nu vindem și nu închiriem datele tale. Le pot primi doar furnizorii care ne ajută să funcționăm, pe baza unui contract de prelucrare (art. 28 GDPR):</p>
        <List
          items={[
            <>{COMPANY.hosting};</>,
            <>{COMPANY.formService};</>,
            <>{COMPANY.newsletterService};</>,
            'programul informatic de gestiune a programărilor cabinetului.',
          ]}
        />
        <p>Putem transmite date autorităților publice doar atunci când legea ne obligă.</p>
        {/* TODO: dacă un furnizor are serverele în afara UE/SEE, menționați țara și garanția (EU-US Data Privacy Framework sau clauze contractuale standard) */}
        <p>
          Dacă un furnizor prelucrează date în afara Spațiului Economic European, ne asigurăm că transferul are garanții adecvate (decizie de adecvare,
          precum EU-US Data Privacy Framework, sau clauze contractuale standard aprobate de Comisia Europeană).
        </p>
      </Section>

      <Section title="5. Drepturile tale">
        <p>Conform GDPR, ai dreptul:</p>
        <List
          items={[
            'să afli ce date avem despre tine și să primești o copie (dreptul de acces);',
            'să ceri corectarea datelor greșite (rectificare);',
            'să ceri ștergerea datelor, când nu mai avem un motiv legal să le păstrăm;',
            'să ceri restricționarea prelucrării;',
            'să primești datele într-un format structurat sau să ceri transmiterea lor către altcineva (portabilitate);',
            'să te opui prelucrării bazate pe interesul nostru legitim;',
            'să îți retragi oricând consimțământul (de exemplu, dezabonarea de la newsletter), fără să afecteze prelucrarea făcută până atunci.',
          ]}
        />
        <p>
          Pentru oricare dintre aceste drepturi, scrie-ne la <A href={`mailto:${COMPANY.privacyEmail}`}>{COMPANY.privacyEmail}</A>. Îți răspundem în cel mult
          o lună de la primirea cererii.
        </p>
        <p>
          Dacă consideri că datele tale nu sunt prelucrate corect, poți depune o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor
          cu Caracter Personal (ANSPDCP), B-dul G-ral. Gheorghe Magheru nr. 28-30, sector 1, București, <A href={LEGAL_LINKS.anspdcp}>www.dataprotection.ro</A>.
        </p>
      </Section>

      <Section title="6. Decizii automate">
        <p>Nu luăm decizii bazate exclusiv pe prelucrarea automată a datelor tale și nu facem profilare.</p>
      </Section>

      <Section title="7. Securitatea datelor">
        <p>
          Site-ul funcționează prin conexiune criptată (HTTPS). Accesul la datele din formular îl au doar persoanele din clinică care se ocupă de programări,
          obligate să păstreze confidențialitatea.
        </p>
      </Section>

      <Section title="8. Cookie-uri">
        <p>
          Detalii despre cookie-uri găsești în <A href={LEGAL_LINKS.cookies}>Politica de cookie-uri</A>. Pe scurt: în prezent site-ul nu folosește cookie-uri
          și nu încarcă servicii de la terți.
        </p>
      </Section>

      <Section title="9. Modificări">
        <p>Putem actualiza această politică. Versiunea în vigoare este mereu cea publicată pe această pagină, cu data ultimei actualizări de mai sus.</p>
      </Section>
    </LegalPage>
  );
}
