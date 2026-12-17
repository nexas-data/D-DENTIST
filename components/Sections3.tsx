'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useState, type FormEvent } from 'react';
import { BLOG, BRAND, CONTACT, CTA, FAQ, FOOTER, HOURS, PRICING, SOCIAL } from '../lib/content';
import { Logo } from './Navbar';
import { ArrowIcon, Button, Check, EASE, Reveal, SectionHeading } from './ui';

/* 9. PREȚURI */
export function Pricing() {
  return (
    <section id="preturi" className="bg-surface py-20 md:py-32">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <SectionHeading eyebrow={PRICING.eyebrow} title={PRICING.title} center />
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {PRICING.plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}
              className={`group relative flex flex-col rounded-xl2 p-8 transition-all duration-500 ease-smooth hover:-translate-y-2 md:p-10 ${p.featured ? 'bg-ink text-white shadow-card' : 'bg-white text-ink shadow-soft hover:shadow-card'}`}>
              {p.featured && (
                <span className="absolute right-6 top-6 rounded-full bg-accent px-3 py-1 text-[12px] font-bold text-ink">Cel mai ales</span>
              )}
              <h3 className="font-heading text-[22px] font-bold">{p.name}</h3>
              <p className={`mt-2 text-[15px] ${p.featured ? 'text-white/70' : 'text-body'}`}>{p.desc}</p>
              <div className="mt-8 flex items-end gap-2">
                <span className="font-heading text-[56px] font-extrabold leading-none tracking-[-0.03em]">{p.price}</span>
                <span className={`pb-1.5 text-[16px] font-medium ${p.featured ? 'text-white/70' : 'text-body'}`}>lei/lună</span>
              </div>
              <div className={`my-8 h-px ${p.featured ? 'bg-white/15' : 'bg-line'}`} />
              <ul className="flex flex-1 flex-col gap-4">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[16px]">
                    <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${p.featured ? 'bg-accent text-ink' : 'bg-primary-light text-primary'}`}><Check className="h-3 w-3" /></span>
                    {f}
                  </li>
                ))}
              </ul>
              <Button href="#programare" variant={p.featured ? 'light' : 'primary'} className="mt-10 w-full justify-between">{PRICING.cta}</Button>
              <p className={`mt-4 text-center text-[13px] ${p.featured ? 'text-white/60' : 'text-body'}`}>{PRICING.terms}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 text-center text-[17px] text-body">
          {PRICING.custom}{' '}
          <a href="#contact" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary">{PRICING.customLink}</a>
        </Reveal>
      </div>
    </section>
  );
}

/* 10. BLOG */
export function Blog() {
  return (
    <section id="blog" className="py-20 md:py-32">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow={BLOG.eyebrow} title={BLOG.title} />
          <Reveal><Button href="#blog" variant="outline">{BLOG.cta}</Button></Reveal>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {BLOG.posts.map((b, i) => (
            <Reveal as="article" key={b.title} delay={i * 0.1} className="group">
              <a href="#blog" className="block">
                <div className="relative aspect-[800/560] overflow-hidden rounded-card">
                  <img src={b.image} alt={b.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-110" />
                  <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/10" />
                </div>
                <div className="mt-6 flex items-center gap-3 text-[14px] text-body">
                  <time>{b.date}</time>
                  <span className="h-1 w-1 rounded-full bg-body/50" />
                  <span>{b.read}</span>
                </div>
                <h3 className="mt-3 font-heading text-[22px] font-bold leading-[1.3] tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-primary">{b.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.65] text-body">{b.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-primary">
                  Citește articolul <ArrowIcon className="h-4 w-4 transition-transform duration-500 ease-smooth group-hover:rotate-45" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 11. FAQ */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-surface py-20 md:py-32">
      <div className="mx-auto grid grid-cols-1 max-w-site gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow={FAQ.eyebrow} title={FAQ.title} />
          <Reveal delay={0.1}>
            <p className="mt-5 text-[17px] leading-[1.7] text-body">
              Nu ai găsit răspunsul? Sună-ne la <a href={CONTACT.phoneHref} className="font-semibold text-primary">{CONTACT.phoneDisplay}</a>.
            </p>
          </Reveal>
        </div>
        <div className="flex flex-col gap-4">
          {FAQ.items.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.06} y={24}
                className={`rounded-card border bg-white transition-colors duration-300 ${isOpen ? 'border-primary/40 shadow-soft' : 'border-transparent'}`}>
                <h3>
                  <button id={`faq-q-${i}`} aria-controls={`faq-a-${i}`} aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 p-6 text-left font-heading text-[18px] font-bold text-ink md:p-7 md:text-[20px]">
                    {f.q}
                    <span className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors duration-300 ${isOpen ? 'bg-primary text-white' : 'bg-surface text-ink'}`}>
                      <span className="absolute h-0.5 w-4 bg-current" />
                      <motion.span className="absolute h-4 w-0.5 bg-current" animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }} transition={{ duration: 0.35, ease: EASE }} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}
                      initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }} className="overflow-hidden">
                      <p className="px-6 pb-7 text-[16px] leading-[1.7] text-body md:px-7">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 12. CTA */
export function Cta() {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <Reveal className="relative mx-auto max-w-site overflow-hidden rounded-xl2 bg-primary">
        <img src="images/cta-bg.svg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-luminosity" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary/90 to-primary/60" />
        <div className="relative mx-auto flex max-w-[760px] flex-col items-center px-6 py-20 text-center md:py-28">
          <span className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />{CTA.eyebrow}
          </span>
          <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-white md:text-[52px]">{CTA.title}</h2>
          <p className="mt-5 max-w-[560px] text-[17px] leading-[1.7] text-white/80">{CTA.text}</p>
          <Button href="#programare" variant="light" className="mt-10">{CTA.button}</Button>
        </div>
      </Reveal>
    </section>
  );
}

/* 13. FOOTER */
const ICONS: Record<string, string> = {
  Facebook: 'M14 8h3V4h-3c-2.8 0-4 1.8-4 4.5V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6Z',
  Instagram: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM17.3 5.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z',
  TikTok: 'M16.6 2h-3.3v13.2a2.8 2.8 0 1 1-2-2.7V9.1a6.1 6.1 0 1 0 5.3 6.1V8.6a8 8 0 0 0 4.4 1.3V6.6a4.4 4.4 0 0 1-4.4-4.6Z',
  YouTube: 'M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15V9l5.8 3-5.8 3Z',
};
function SocialIcon({ name }: { name: string }) {
  return <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden><path d={ICONS[name]} fillRule="evenodd" /></svg>;
}

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: conectează newsletterul la serviciul de email marketing (Mailchimp, Brevo etc.).
    setSubscribed(true);
    e.currentTarget.reset();
  };
  return (
    <footer id="contact" className="bg-ink pt-20 text-white/70">
      <div className="mx-auto grid grid-cols-1 max-w-site gap-12 px-5 md:px-8 lg:grid-cols-[1.3fr_0.8fr_0.9fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-6 max-w-[320px] text-[15px] leading-[1.7]">{FOOTER.about}</p>
          <ul className="mt-6 space-y-2 text-[15px]">
            <li><a href={CONTACT.phoneHref} className="transition-colors hover:text-white">{CONTACT.phoneDisplay}</a></li>
            <li><a href={`mailto:${CONTACT.email}`} className="transition-colors hover:text-white">{CONTACT.email}</a></li>
            <li><a href={CONTACT.mapUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">{CONTACT.address}</a></li>
          </ul>
          <p className="mt-8 text-[14px] font-semibold text-white">{FOOTER.social}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition-all duration-300 hover:border-accent hover:bg-accent hover:text-ink">
                  <SocialIcon name={s.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        {FOOTER.columns.map((c) => (
          <div key={c.title}>
            <h3 className="font-heading text-[17px] font-bold text-white">{c.title}</h3>
            <ul className="mt-6 space-y-3 text-[15px]">
              {c.links.map((l) => (
                <li key={l.label}><a href={l.href} className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-white">{l.label}</a></li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="font-heading text-[17px] font-bold text-white">Program</h3>
          <ul className="mt-6 space-y-3 text-[15px]">
            {HOURS.map((h) => (
              <li key={h.day} className="flex justify-between gap-4 border-b border-white/10 pb-3">
                <span>{h.day}</span><span className="font-semibold text-white">{h.time}</span>
              </li>
            ))}
          </ul>
          <h3 className="mt-10 font-heading text-[17px] font-bold text-white">{FOOTER.newsletterTitle}</h3>
          <p className="mt-3 text-[15px]">{FOOTER.newsletterText}</p>
          <form onSubmit={onSubmit} className="mt-5 flex rounded-full bg-white/10 p-1.5 focus-within:ring-2 focus-within:ring-accent">
            <label htmlFor="nl-email" className="sr-only">Adresa de email</label>
            <input id="nl-email" type="email" required placeholder="Adresa ta de email"
              className="min-w-0 flex-1 bg-transparent px-4 text-[16px] text-white outline-none placeholder:text-white/40" />
            <button type="submit" className="rounded-full bg-accent px-5 py-3 text-[14px] font-bold text-ink transition-colors duration-300 hover:bg-white">{FOOTER.newsletterButton}</button>
          </form>
          <AnimatePresence>
            {subscribed && (
              <motion.p role="status" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3 text-[14px] text-accent">{FOOTER.newsletterSuccess}</motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-site flex-col items-center justify-between gap-4 border-t border-white/10 px-5 py-8 text-[14px] md:flex-row md:px-8">
        <p>© {new Date().getFullYear()} {BRAND}. Toate drepturile rezervate.</p>
        <ul className="flex flex-wrap justify-center gap-6">
          {FOOTER.legal.map((l) => <li key={l.label}><a href={l.href} className="transition-colors hover:text-white">{l.label}</a></li>)}
        </ul>
        <a href="#acasa" className="group flex items-center gap-2 text-white">
          Înapoi sus
          <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 transition-colors group-hover:bg-white group-hover:text-ink">
            <ArrowIcon className="h-4 w-4 -rotate-45" />
          </span>
        </a>
      </div>
    </footer>
  );
}
