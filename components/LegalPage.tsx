'use client';

import type { ReactNode } from 'react';
import { ArrowLeftIcon, InfoIcon } from '@phosphor-icons/react';
import { CONTACT } from '../lib/content';
import { COMPANY, LEGAL_LINKS } from '../lib/legal';
import { Logo } from './Header';
import { btn } from './ui';

/* Machetă comună pentru paginile legale (confidențialitate, cookie-uri, termeni) */
export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  const links = [
    { label: 'Politica de confidențialitate', href: LEGAL_LINKS.privacy },
    { label: 'Politica de cookie-uri', href: LEGAL_LINKS.cookies },
    { label: 'Termeni și condiții', href: LEGAL_LINKS.terms },
  ];
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-foreground/10 bg-background">
        <div className="container mx-auto flex items-center justify-between gap-4 py-4">
          <Logo href={LEGAL_LINKS.home} />
          <a className={btn('outline', '!px-4 !py-2 text-sm')} href={LEGAL_LINKS.home}>
            <ArrowLeftIcon size={16} aria-hidden /> Înapoi la site
          </a>
        </div>
      </header>
      <main className="flex-1 bg-background-secondary py-12 md:py-20">
        <article className="container mx-auto max-w-3xl">
          <h1 className="mb-3 font-heading text-4xl leading-tight text-foreground md:text-5xl">{title}</h1>
          <p className="mb-8 font-body text-sm text-foreground/50">Ultima actualizare: {COMPANY.updated}</p>
          {/* TODO: elimină caseta după completarea datelor reale și verificarea juridică */}
          <div className="mb-10 flex items-start gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4 font-body text-sm text-primary-dark">
            <InfoIcon size={20} weight="fill" className="mt-0.5 shrink-0" aria-hidden />
            <p>Document cu date de test. Se completează cu datele reale ale clinicii și se verifică juridic înainte de lansarea site-ului.</p>
          </div>
          <div className="legal-prose rounded-2xl bg-background p-6 md:p-10">{children}</div>
        </article>
      </main>
      <footer className="border-t border-foreground/10 bg-[#e1eafe]">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-6 text-center text-sm text-foreground/50 md:flex-row md:text-left">
          <p>© {new Date().getFullYear()} {COMPANY.legalName} · CUI {COMPANY.cui} · {COMPANY.regCom} · {CONTACT.email}</p>
          <nav className="flex flex-wrap justify-center gap-6" aria-label="Pagini legale">
            {links.map((l) => <a key={l.href} className="transition-colors duration-fast hover:text-primary" href={l.href}>{l.label}</a>)}
          </nav>
        </div>
      </footer>
    </div>
  );
}

/* Elemente de text pentru paginile legale */
export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-10 last:mb-0">
      <h2 className="mb-4 font-heading text-2xl text-foreground md:text-3xl">{title}</h2>
      <div className="space-y-4 font-body text-base leading-relaxed text-foreground/75">{children}</div>
    </section>
  );
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-6 marker:text-primary">
      {items.map((it, i) => <li key={i}>{it}</li>)}
    </ul>
  );
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-foreground/10">
      <table className="w-full min-w-[560px] border-collapse text-left text-sm">
        <thead className="bg-background-secondary text-foreground">
          <tr>{head.map((h) => <th key={h} className="border-b border-foreground/10 px-4 py-3 font-medium">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="align-top even:bg-background-secondary/50">
              {r.map((c, j) => <td key={j} className="border-b border-foreground/10 px-4 py-3 last:border-r-0">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function A({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith('http');
  return <a className="text-primary underline underline-offset-2 hover:text-primary-dark" href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>;
}
