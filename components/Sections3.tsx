'use client';

import { CheckIcon, EnvelopeIcon, FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon, MapPinIcon, MinusIcon, PaperPlaneTiltIcon, PhoneIcon, PlusIcon, SparkleIcon, TwitterLogoIcon, XIcon } from '@phosphor-icons/react';
import { useState, type FormEvent } from 'react';
import { BLOG, CONTACT, CTA, FAQ, FOOTER, HOURS, PRICING, SERVICE_ITEMS, SOCIAL } from '../lib/content';
import { COMPANY, LEGAL_LINKS } from '../lib/legal';
import { Logo } from './Header';
import { PhoneButton } from './Sections1';
import { ArrowButton, btn, Counter, Eyebrow, H2 } from './ui';
import { CurtainImage, Reveal, RevealGroup, SplitHeading } from './motion';

/* 9. PREȚURI */
export function Pricing() {
  return (
    <section id="preturi" className="relative overflow-hidden bg-background-secondary py-20 md:py-24 lg:py-32">
      <div className="container mx-auto">
        <div className="mx-auto mb-12 max-w-2xl text-center lg:mb-16">
          <Reveal><Eyebrow>{PRICING.eyebrow}</Eyebrow></Reveal>
          <SplitHeading text={PRICING.title} className={`mt-4 ${H2}`} />
        </div>
        <RevealGroup className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8" itemClassName="h-full" stagger={0.12} y={70}>
          {PRICING.plans.map((p) => (
            <div key={p.name} className="relative flex h-full flex-col rounded-2xl border border-border bg-background p-6 transition-all duration-normal hover:border-primary/50 hover:shadow-md sm:p-8">
              <div className="mb-6">
                <h3 className="font-heading text-2xl text-foreground">{p.name}</h3>
                <p className="mt-1 font-body text-sm text-foreground-muted">{p.desc}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-heading text-5xl text-foreground sm:text-6xl"><Counter value={Number(p.price)} duration={2.2} /></span>
                  <span className="font-body text-sm text-foreground-muted">{PRICING.currency} {PRICING.per}</span>
                </div>
              </div>
              <div className="mb-6 border-t border-border" />
              <p className="mb-4 font-ui text-xs font-semibold uppercase tracking-wide text-foreground-muted">{PRICING.included}</p>
              <ul className="mb-8 grow space-y-3">
                {p.features.map((f) => (
                  <li key={f.t} className="flex items-start gap-3">
                    {f.ok
                      ? <CheckIcon size={20} weight="bold" className="mt-0.5 shrink-0 text-[#00bb7f]" aria-label="Inclus" />
                      : <XIcon size={20} className="mt-0.5 shrink-0 text-foreground-muted/50" aria-label="Nu este inclus" />}
                    <span className={`font-body text-sm ${f.ok ? 'text-foreground' : 'text-foreground-muted/50'}`}>{f.t}</span>
                  </li>
                ))}
              </ul>
              <a href="#programare" className={btn(p.featured ? 'primary' : 'outline', 'w-full')}>{PRICING.cta}</a>
              <a href={LEGAL_LINKS.terms} className="mt-4 block font-body text-xs italic text-foreground-muted underline-offset-2 hover:text-primary hover:underline">{PRICING.terms}</a>
            </div>
          ))}
        </RevealGroup>
        <Reveal className="mt-6 rounded-lg bg-slate-950 p-4 text-center" y={20}>
          <p className="text-center font-body text-sm text-white">
            {PRICING.custom}{' '}
            <a className="text-primary-light hover:underline" href="#contact">{PRICING.customLink}</a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* 10. BLOG */
export function Blog() {
  return (
    <section id="blog" className="relative overflow-hidden bg-background-tertiary py-20 md:py-24 lg:py-32">
      <div className="container mx-auto">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-16">
          <div>
            <Reveal><Eyebrow>{BLOG.eyebrow}</Eyebrow></Reveal>
            <SplitHeading text={BLOG.title} className={`mt-4 ${H2}`} />
          </div>
          <div className="hidden shrink-0 sm:block"><ArrowButton href="#blog">{BLOG.cta}</ArrowButton></div>
        </div>
        <RevealGroup className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" itemClassName="h-full" stagger={0.12}>
          {BLOG.posts.map((b, i) => (
            <article key={b.title} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-background transition-all duration-normal hover:shadow-md">
              <a className="relative block aspect-16/10 overflow-hidden" href="#blog" aria-label={b.title}>
                <CurtainImage src={b.image} alt={b.title} delay={0.1 + i * 0.12} className="!absolute inset-0" imgClassName="transition-transform duration-500 group-hover:scale-105" />
              </a>
              <div className="flex grow flex-col p-5 sm:p-6">
                <div className="mb-3 flex items-center gap-3 font-body text-xs font-medium uppercase text-primary">
                  <span>{b.date}</span><span className="h-1 w-1 rounded-full bg-foreground-muted" /><span>{b.read}</span>
                </div>
                <a href="#blog">
                  <h3 className="mb-2 font-heading text-2xl leading-snug text-foreground transition-colors duration-normal group-hover:text-primary">{b.title}</h3>
                </a>
                <p className="line-clamp-2 font-body text-sm leading-relaxed text-foreground-muted">{b.excerpt}</p>
              </div>
            </article>
          ))}
        </RevealGroup>
        <div className="mt-10 text-center sm:hidden"><ArrowButton href="#blog">{BLOG.cta}</ArrowButton></div>
      </div>
    </section>
  );
}

/* 11. FAQ */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative overflow-hidden bg-background-secondary pb-20 pt-20 md:pb-24 md:pt-24 lg:pb-32 lg:pt-32">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <CurtainImage src={FAQ.image.src} alt={FAQ.image.alt} from="bottom" className="order-2 h-[400px] rounded-2xl lg:order-1 lg:h-auto" />
          <div className="order-1 lg:order-2">
            <div className="mb-8 lg:mb-10">
              <Reveal><Eyebrow>{FAQ.eyebrow}</Eyebrow></Reveal>
              <SplitHeading text={FAQ.title} className={`mt-4 ${H2}`} />
            </div>
            <RevealGroup className="space-y-3" stagger={0.08} y={24}>
              {FAQ.items.map((f, i) => {
                const isOpen = open === i;
                return (
                  <div key={f.q} className={`rounded-xl border bg-background transition-all duration-300 ${isOpen ? 'border-primary' : 'border-border hover:border-primary/50'}`}>
                    <h3>
                      <button id={`faq-q-${i}`} aria-controls={`faq-a-${i}`} aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 p-4 text-left sm:p-5">
                        <span className="font-heading text-base text-foreground sm:text-lg">{f.q}</span>
                        <div className="shrink-0 text-primary transition-colors duration-300">{isOpen ? <MinusIcon size={20} aria-hidden /> : <PlusIcon size={20} aria-hidden />}</div>
                      </button>
                    </h3>
                    <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`} aria-hidden={!isOpen}>
                      <div className="px-4 pb-4 sm:px-5 sm:pb-5">
                        <p className="font-body text-sm leading-relaxed text-foreground/70 sm:text-base">{f.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 12. CTA */
export function Cta() {
  return (
    <section className="relative overflow-hidden bg-background-secondary pb-20 md:pb-24 lg:pb-32">
      <div className="container mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-primary/10 to-background-secondary px-8 pt-16 lg:p-32">
          <div className="space-y-8 text-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-background py-1 pl-1 pr-4 font-ui text-xs font-semibold uppercase tracking-wide text-primary">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10"><SparkleIcon size={16} weight="fill" aria-hidden /></div>
                {CTA.eyebrow}
              </div>
              <SplitHeading text={CTA.title} className={`mx-auto max-w-3xl ${H2}`} />
              <Reveal delay={0.2}><p className="mx-auto max-w-2xl font-body text-lg leading-relaxed text-foreground-muted">{CTA.text}</p></Reveal>
            </div>
            <Reveal delay={0.3} className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ArrowButton href="#programare">{CTA.button}</ArrowButton>
              <PhoneButton />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 13. FOOTER (bandă „Ne găsești și pe” + footer) */
export function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: conectează newsletterul la serviciul de email marketing (Mailchimp, Brevo etc.).
    setSubscribed(true);
    e.currentTarget.reset();
  };
  const linkCls = 'text-sm font-medium text-foreground/60 transition-colors duration-fast hover:text-primary';
  const socials = [
    { href: SOCIAL.facebook, label: 'Facebook', Icon: FacebookLogoIcon },
    { href: SOCIAL.instagram, label: 'Instagram', Icon: InstagramLogoIcon },
    { href: SOCIAL.twitter, label: 'X / Twitter', Icon: TwitterLogoIcon },
    { href: SOCIAL.linkedin, label: 'LinkedIn', Icon: LinkedinLogoIcon },
  ];
  return (
    <>
      <section id="contact" className="relative overflow-hidden bg-primary">
        <div className="container mx-auto py-12">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:gap-6">
            <h2 className="font-heading text-xl text-white sm:text-2xl">{FOOTER.connect}</h2>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
              <a className="flex items-center gap-3 text-white transition-colors duration-normal hover:text-white/80" href={CONTACT.phoneHref}>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10"><PhoneIcon size={16} weight="fill" aria-hidden /></div>
                <span className="font-heading text-xl">{CONTACT.phoneDisplay}</span>
              </a>
              <a className="flex items-center gap-3 text-white transition-colors duration-normal hover:text-white/80" href={`mailto:${CONTACT.email}`}>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10"><EnvelopeIcon size={16} weight="fill" aria-hidden /></div>
                <span className="font-heading text-xl">{CONTACT.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <footer className="bg-[#e8effe] text-foreground/70">
        <div className="container mx-auto px-4 py-12 lg:py-16">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2"><Logo /></div>
              <p className="mb-4 text-sm leading-relaxed text-foreground/60">{FOOTER.about}</p>
              <div className="flex gap-2">
                {socials.map(({ href, label, Icon }) => (
                  <a key={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-transparent bg-background text-primary transition-all duration-fast hover:bg-primary hover:text-white" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                    <Icon size={18} weight="fill" aria-hidden />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-4 font-heading text-xl text-foreground sm:text-2xl">{FOOTER.quickLinksTitle}</h3>
              <ul className="space-y-2">{FOOTER.quickLinks.map((l) => <li key={l.label}><a className={linkCls} href={l.href}>{l.label}</a></li>)}</ul>
            </div>
            <div>
              <h3 className="mb-4 font-heading text-xl text-foreground sm:text-2xl">{FOOTER.servicesTitle}</h3>
              <ul className="space-y-2">{SERVICE_ITEMS.map((s) => <li key={s.title}><a className={linkCls} href="#servicii">{s.title}</a></li>)}</ul>
            </div>
            <div>
              <h3 className="mb-4 font-heading text-xl text-foreground sm:text-2xl">{FOOTER.contactTitle}</h3>
              <ul className="space-y-3 text-sm font-medium text-foreground/60">
                <li className="flex items-start gap-2"><MapPinIcon size={16} weight="fill" className="mt-0.5 shrink-0 text-primary" aria-hidden /><span>{CONTACT.addressLine1}<br />{CONTACT.addressLine2}</span></li>
                <li className="flex items-center gap-2"><PhoneIcon size={16} weight="fill" className="shrink-0 text-primary" aria-hidden /><a className="transition-colors duration-fast hover:text-primary" href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a></li>
                <li className="flex items-center gap-2"><EnvelopeIcon size={16} weight="fill" className="shrink-0 text-primary" aria-hidden /><a className="transition-colors duration-fast hover:text-primary" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              </ul>
              <div className="mt-6">
                <h4 className="mb-2 font-heading text-xl text-foreground sm:text-2xl">{FOOTER.hoursTitle}</h4>
                <p className="text-sm font-medium text-foreground/60">{HOURS.map((h, i) => <span key={h}>{h}{i < HOURS.length - 1 && <br />}</span>)}</p>
              </div>
            </div>
          </div>
          <div className="mt-12 border-t border-foreground/10 pt-8">
            <div className="mx-auto max-w-md text-center">
              <h3 className="mb-2 font-heading text-2xl text-foreground">{FOOTER.newsletterTitle}</h3>
              <p className="mb-4 text-sm text-foreground/60">{FOOTER.newsletterText}</p>
              <form onSubmit={onSubmit}>
                <div className="relative">
                  <label htmlFor="nl-email" className="sr-only">{FOOTER.newsletterPlaceholder}</label>
                  <input id="nl-email" name="nl-email" className="w-full rounded-full border border-foreground/10 bg-background px-4 py-3 pr-12 font-body text-base text-foreground transition-all duration-fast placeholder:text-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50 sm:text-sm" type="email" required placeholder={FOOTER.newsletterPlaceholder} />
                  <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
                    <button className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white transition-colors duration-fast hover:bg-primary-dark disabled:opacity-50" type="submit" aria-label="Abonează-te">
                      <PaperPlaneTiltIcon size={16} weight="fill" aria-hidden />
                    </button>
                  </div>
                </div>
                <label htmlFor="nl-consent" className="mt-3 flex cursor-pointer items-start gap-2 text-left font-body text-xs text-foreground/50">
                  <input id="nl-consent" name="nl-consent" type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-primary" />
                  <span>{FOOTER.newsletterConsent} <a className="underline hover:text-primary" href={LEGAL_LINKS.privacy}>{FOOTER.newsletterConsentLink}</a>.</span>
                </label>
                {subscribed && <p role="status" className="mt-3 text-sm text-primary">{FOOTER.newsletterSuccess}</p>}
              </form>
            </div>
          </div>
        </div>
        <div className="border-t border-foreground/10 bg-[#e1eafe]">
          <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-foreground/50 md:flex-row">
            <div className="text-center md:text-left">
              <p>© {new Date().getFullYear()} {FOOTER.copyright}</p>
              {/* date de identificare (Legea 365/2002, Legea 26/1990) — vezi lib/legal.ts */}
              <p className="mt-1 text-xs">{COMPANY.legalName} · CUI {COMPANY.cui} · {COMPANY.regCom} · Capital social {COMPANY.capital} · {COMPANY.cmsr} · Membru CMSR</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {FOOTER.legal.map((l) => <a key={l.label} className="transition-colors duration-fast hover:text-primary" href={l.href}>{l.label}</a>)}
              {/* TODO: înlocuiește cu pictograma oficială SAL (descarc-o de pe anpc.ro și găzduiește-o local, nu prin link direct) */}
              <a className="rounded border border-foreground/20 px-2 py-1 text-xs font-medium transition-colors duration-fast hover:border-primary hover:text-primary" href={LEGAL_LINKS.anpcSal} target="_blank" rel="noopener noreferrer">{FOOTER.anpcSal}</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
