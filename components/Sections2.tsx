'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { BOOKING, SERVICES, TEAM, TESTIMONIALS } from '../lib/content';
import { ArrowIcon, Button, EASE, Reveal, RevealImage, SectionHeading, Stars } from './ui';

/* 6. ECHIPĂ */
export function Team() {
  return (
    <section id="echipa" className="py-20 md:py-32">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow={TEAM.eyebrow} title={TEAM.title} />
          <Reveal><Button href="#echipa" variant="outline">{TEAM.cta}</Button></Reveal>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.members.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.1} className="group">
              <div className="relative overflow-hidden rounded-card">
                <RevealImage src={m.image} alt={m.name} className="aspect-[600/720] rounded-card" imgClass="transition-transform duration-700 ease-smooth group-hover:scale-105" overlay />
                <div className="absolute inset-x-4 bottom-4 flex translate-y-3 items-center justify-between rounded-2xl bg-white/95 p-4 opacity-95 backdrop-blur transition-all duration-500 ease-smooth group-hover:translate-y-0 group-hover:opacity-100">
                  <div>
                    <h3 className="font-heading text-[20px] font-bold text-ink">{m.name}</h3>
                    <p className="text-[14px] text-body">{m.role}</p>
                  </div>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-white transition-transform duration-500 ease-smooth group-hover:rotate-45">
                    <ArrowIcon className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 7. TESTIMONIALE — slider nativ (scroll-snap) cu butoane, săgeți tastatură și autoplay */
export function Testimonials() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = TESTIMONIALS.items.length;

  const go = useCallback((i: number) => {
    const el = track.current; if (!el) return;
    const target = ((i % n) + n) % n;
    const card = el.children[target] as HTMLElement | undefined;
    if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: 'smooth' });
  }, [n]);

  useEffect(() => {
    const el = track.current; if (!el) return;
    const onScroll = () => {
      const kids = Array.from(el.children) as HTMLElement[];
      let best = 0, dist = Infinity;
      kids.forEach((k, i) => { const d = Math.abs(k.offsetLeft - el.offsetLeft - el.scrollLeft); if (d < dist) { dist = d; best = i; } });
      setIndex(best);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => {
      const el = track.current; if (!el) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      go(atEnd ? 0 : index + 1);
    }, 5000);
    return () => clearInterval(t);
  }, [index, paused, go]);

  return (
    <section id="testimoniale" className="overflow-hidden bg-surface py-20 md:py-32">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow={TESTIMONIALS.eyebrow} title={TESTIMONIALS.title} />
          <Reveal className="flex gap-3">
            {[{ d: -1, l: 'Recenzia anterioară' }, { d: 1, l: 'Recenzia următoare' }].map(({ d, l }) => (
              <button key={d} onClick={() => go(index + d)} aria-label={l}
                className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 bg-white text-ink transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white">
                <ArrowIcon className={`h-5 w-5 ${d < 0 ? '-rotate-[135deg]' : 'rotate-45'}`} />
              </button>
            ))}
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <div
            ref={track}
            tabIndex={0}
            role="region"
            aria-label="Recenzii pacienți"
            onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); } }}
            onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-4 outline-none md:mx-0 md:px-0"
          >
            {TESTIMONIALS.items.map((t) => (
              <figure key={t.name} className="flex w-[86%] min-w-0 shrink-0 snap-start flex-col rounded-card bg-white p-8 shadow-soft transition-shadow duration-500 hover:shadow-card sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
                <div className="flex items-center justify-between">
                  <Stars />
                  <svg viewBox="0 0 32 32" className="h-9 w-9 text-primary/20" fill="currentColor" aria-hidden><path d="M9.3 24c-2.6 0-4.6-2.1-4.6-5 0-5 3.7-9.6 8.4-11l1 1.8c-2.9 1.2-4.6 3.5-4.8 5.7 2.4 0 4.3 1.9 4.3 4.3S11.7 24 9.3 24Zm13.3 0c-2.6 0-4.6-2.1-4.6-5 0-5 3.7-9.6 8.4-11l1 1.8c-2.9 1.2-4.6 3.5-4.8 5.7 2.4 0 4.3 1.9 4.3 4.3S25 24 22.6 24Z" /></svg>
                </div>
                <blockquote className="mt-6 flex-1 text-[17px] leading-[1.7] text-ink">„{t.text}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-4 border-t border-line pt-6">
                  <img src={t.image} alt={t.name} className="h-12 w-12 rounded-full object-cover" loading="lazy" />
                  <div>
                    <span className="block font-heading text-[17px] font-bold text-ink">{t.name}</span>
                    <span className="text-[14px] text-body">{t.role}</span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex gap-1" role="tablist" aria-label="Alege recenzia">
            {TESTIMONIALS.items.map((t, i) => (
              <button key={t.name} role="tab" aria-selected={i === index} aria-label={`Recenzia ${i + 1}`} onClick={() => go(i)}
                className="group/dot grid h-6 min-w-6 place-items-center px-1">
                <span className={`block h-2 rounded-full transition-all duration-500 ease-smooth ${i === index ? 'w-8 bg-primary' : 'w-2 bg-ink/20 group-hover/dot:bg-ink/40'}`} />
              </button>
            ))}
          </div>
          <Button href="#testimoniale" variant="outline">{TESTIMONIALS.cta}</Button>
        </div>
      </div>
    </section>
  );
}

/* 8. PROGRAMARE */
const field = 'w-full rounded-2xl border border-line bg-white px-5 py-4 text-[16px] text-ink outline-none transition-all duration-300 placeholder:text-body/60 focus:border-primary focus:ring-4 focus:ring-primary/10';

export function Booking() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: conectează formularul la un backend / serviciu de email (ex. API route, Formspree, Resend).
    setSent(true);
    e.currentTarget.reset();
  };
  const today = new Date();
  const min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  return (
    <section id="programare" className="py-20 md:py-32">
      <div className="mx-auto grid grid-cols-1 max-w-site items-stretch gap-12 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="flex flex-col">
          <SectionHeading eyebrow={BOOKING.eyebrow} title={BOOKING.title} />
          <Reveal delay={0.1}><p className="mt-5 max-w-[460px] text-[17px] leading-[1.7] text-body">{BOOKING.text}</p></Reveal>
          <RevealImage src="images/booking.svg" alt="Recepția clinicii D DENT" className="mt-10 hidden aspect-[640/820] flex-1 rounded-xl2 lg:block" />
        </div>
        <Reveal delay={0.1} className="rounded-xl2 bg-surface p-6 sm:p-10">
          <form onSubmit={onSubmit} className="grid gap-grid-cols-1 5 sm:grid-cols-2" aria-label="Formular de programare">
            <label className="sm:col-span-2">
              <span className="mb-2 block text-[14px] font-semibold text-ink">Nume complet *</span>
              <input id="b-name" name="name" required autoComplete="name" placeholder="Numele tău" className={field} />
            </label>
            <label>
              <span className="mb-2 block text-[14px] font-semibold text-ink">Telefon *</span>
              <input id="b-phone" name="phone" type="tel" required autoComplete="tel" placeholder="07xx xxx xxx" className={field} />
            </label>
            <label>
              <span className="mb-2 block text-[14px] font-semibold text-ink">Email *</span>
              <input id="b-email" name="email" type="email" required autoComplete="email" placeholder="nume@exemplu.ro" className={field} />
            </label>
            <label className="sm:col-span-2">
              <span className="mb-2 block text-[14px] font-semibold text-ink">Serviciu *</span>
              <select id="b-service" name="service" required defaultValue="" className={`${field} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230B2530%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:20px] bg-[right_18px_center] bg-no-repeat pr-12`}>
                <option value="" disabled>Alege serviciul</option>
                {SERVICES.items.map((s) => <option key={s.title}>{s.title}</option>)}
              </select>
            </label>
            <label>
              <span className="mb-2 block text-[14px] font-semibold text-ink">Data *</span>
              <input id="b-date" name="date" type="date" required min={min} className={field} />
            </label>
            <label>
              <span className="mb-2 block text-[14px] font-semibold text-ink">Ora *</span>
              <select id="b-time" name="time" required defaultValue="" className={`${field} appearance-none`}>
                <option value="" disabled>Alege ora</option>
                {BOOKING.times.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label className="sm:col-span-2">
              <span className="mb-2 block text-[14px] font-semibold text-ink">Note</span>
              <textarea id="b-notes" name="notes" rows={4} placeholder="Spune-ne pe scurt ce te deranjează sau orice detaliu util" className={`${field} resize-none`} />
            </label>
            <label className="flex cursor-pointer items-start gap-3 sm:col-span-2">
              <input id="b-privacy" name="privacy" type="checkbox" required className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-primary" />
              <span className="text-[14px] leading-[1.6] text-body">{BOOKING.privacy}</span>
            </label>
            <div className="sm:col-span-2">
              <Button type="submit" className="w-full justify-between sm:w-auto">{BOOKING.submit}</Button>
            </div>
            <AnimatePresence>
              {sent && (
                <motion.p role="status" className="rounded-2xl bg-primary-light p-4 text-[15px] font-medium text-primary-dark sm:col-span-2"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ ease: EASE }}>
                  {BOOKING.success}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
