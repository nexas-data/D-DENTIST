'use client';
import { useMotionPreference } from './useMotionPreference';

import { CalendarBlankIcon, ChatTextIcon, ClockIcon, EnvelopeIcon, PhoneIcon, QuotesIcon, UserIcon } from '@phosphor-icons/react';
import { AnimatePresence, animate, motion, useInView, type AnimationPlaybackControls } from 'framer-motion';
import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { BOOKING, COMPARISON, SERVICE_ITEMS, TESTIMONIALS } from '../lib/content';
import { LEGAL_LINKS } from '../lib/legal';
import { ArrowButton, btn, Eyebrow, H2, Marquee } from './ui';
import { CurtainImage, ParallaxColumn, Reveal, RevealGroup, SplitHeading } from './motion';

/* 7. TESTIMONIALE (grilă în două coloane decalate, ca în șablon) + bandă logo-uri */
export function Testimonials() {
  return (
    <section id="testimoniale" className="relative overflow-hidden bg-background-tertiary py-20 md:py-24 lg:py-32">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:order-1">
            {TESTIMONIALS.columns.map((col, ci) => (
              // coloanele alunecă în sensuri opuse la scroll (doar pe ecrane late)
              <ParallaxColumn key={ci} distance={ci === 0 ? 50 : -50} className={ci === 1 ? 'sm:mt-8' : ''}>
              <RevealGroup className="space-y-4" stagger={0.12}>
                {col.map((t) => (
                  <figure key={t.name} className="rounded-2xl bg-background p-8">
                    <QuotesIcon size={32} weight="fill" className="text-primary" aria-hidden />
                    <blockquote className="mt-8 line-clamp-4 font-heading text-2xl text-foreground">{t.text}</blockquote>
                    <figcaption className="mt-8 flex items-center gap-3">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
                        <img className="absolute inset-0 h-full w-full object-cover" src={t.image} alt={t.name} loading="lazy" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate font-body text-base font-medium text-foreground">{t.name}</h3>
                        <p className="truncate font-body text-sm text-foreground/60">{t.role}</p>
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </RevealGroup>
              </ParallaxColumn>
            ))}
          </div>
          <div className="order-1 space-y-6 lg:order-2">
            <div className="space-y-4">
              <Reveal><Eyebrow>{TESTIMONIALS.eyebrow}</Eyebrow></Reveal>
              <SplitHeading text={TESTIMONIALS.title} className={`max-w-xl ${H2}`} />
              <Reveal delay={0.15}><p className="max-w-md font-body text-base leading-relaxed text-foreground/70">{TESTIMONIALS.text}</p></Reveal>
            </div>
            <Reveal delay={0.25}><ArrowButton href="#testimoniale">{TESTIMONIALS.cta}</ArrowButton></Reveal>
          </div>
        </div>
        <div className="mt-16 md:mt-20 lg:mt-24">
          <p className="mb-12 text-center font-body text-base text-foreground">{TESTIMONIALS.trusted}</p>
          <Marquee animation="animate-marquee-logos" pauseOnHover gradient={{ color: '#E2E8F0', width: 200 }}>
            {TESTIMONIALS.logos.map((l) => (
              <div key={l.src} className="group mx-8 flex items-center justify-center sm:mx-12">
                <img className="opacity-50 transition-all duration-300 hover:opacity-100" src={l.src} alt={l.alt} width={120} height={40} />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}

/* Slider înainte / după (prezent în șablon între testimoniale și programare) */
export function Comparison() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  // la prima apariție, mânerul alunecă singur stânga-dreapta, ca să invite la interacțiune
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useMotionPreference();
  const sweep = useRef<AnimationPlaybackControls | null>(null);
  const touched = useRef(false);
  useEffect(() => {
    if (!inView || reduce || touched.current) return;
    sweep.current = animate(50, [50, 18, 82, 50], { duration: 2.8, ease: 'easeInOut', times: [0, 0.3, 0.75, 1], delay: 0.3, onUpdate: (v) => setPos(v) });
    return () => sweep.current?.stop();
  }, [inView, reduce]);
  const stopSweep = () => { touched.current = true; sweep.current?.stop(); };
  const move = useCallback((clientX: number) => {
    const r = ref.current?.getBoundingClientRect(); if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);
  return (
    <section className="relative w-full bg-background-tertiary" aria-label="Rezultate înainte și după tratament">
      <div className="container mx-auto">
        <div
          ref={ref}
          className="relative aspect-square w-full cursor-col-resize select-none overflow-hidden rounded-2xl touch-pan-y md:aspect-video"
          onPointerDown={(e) => { stopSweep(); dragging.current = true; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); move(e.clientX); }}
          onPointerMove={(e) => { if (dragging.current || e.pointerType === 'mouse') { stopSweep(); move(e.clientX); } }}
          onPointerUp={() => { dragging.current = false; }}
          onPointerCancel={() => { dragging.current = false; }}
        >
          <div className="absolute inset-0">
            <img className="absolute inset-0 h-full w-full object-cover" src={COMPARISON.after.src} alt={COMPARISON.after.alt} draggable={false} loading="lazy" />
          </div>
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <img className="absolute inset-0 h-full w-full object-cover" src={COMPARISON.before.src} alt={COMPARISON.before.alt} draggable={false} loading="lazy" />
          </div>
          <div className="absolute bottom-0 top-0 w-0.5 bg-white shadow-xl transition-opacity" style={{ left: `${pos}%` }}>
            <div
              role="slider" tabIndex={0} aria-label="Compară înainte și după" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)}
              onKeyDown={(e) => { stopSweep(); if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 5)); if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 5)); }}
              className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-2xl transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div className="flex gap-1.5"><div className="h-5 w-0.5 rounded-full bg-primary" /><div className="h-5 w-0.5 rounded-full bg-primary" /></div>
            </div>
          </div>
        </div>
        <p className="mt-3 text-center font-body text-xs italic text-foreground/50">{COMPARISON.note}</p>
      </div>
    </section>
  );
}

/* 8. PROGRAMARE */
const input = 'w-full py-3 rounded-lg bg-foreground/5 border border-foreground/10 text-foreground placeholder:text-foreground/40 font-body text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-fast';

function Field({ id, label, icon, optional, children, top }: { id: string; label: string; icon?: ReactNode; optional?: boolean; children: ReactNode; top?: boolean }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-body text-xs uppercase text-foreground">
        {label}
        {optional ? <span className="text-foreground/50"> {BOOKING.labels.optional}</span> : <span className="ml-0.5 text-primary">*</span>}
      </label>
      <div className="relative">
        {icon && <span className={`pointer-events-none absolute left-3 text-foreground/40 ${top ? 'top-3' : 'top-1/2 -translate-y-1/2'}`}>{icon}</span>}
        {children}
      </div>
    </div>
  );
}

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
  const L = BOOKING.labels, P = BOOKING.placeholders;

  return (
    <section id="programare" className="relative overflow-hidden bg-background-tertiary py-20 md:py-24 lg:py-32">
      <div className="container mx-auto">
        <div className="mb-12 flex flex-col justify-between gap-4 lg:mb-16 lg:flex-row lg:items-end">
          <div>
            <Reveal><Eyebrow>{BOOKING.eyebrow}</Eyebrow></Reveal>
            <SplitHeading text={BOOKING.title} className={`mt-4 max-w-md ${H2}`} />
          </div>
          <Reveal delay={0.15}><p className="max-w-md font-body text-base leading-relaxed text-foreground/70">{BOOKING.text}</p></Reveal>
        </div>
        <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-0">
          <div className="relative z-10 order-2 mx-4 -mt-16 flex items-center sm:mx-6 sm:-mt-24 lg:order-1 lg:-mr-12 lg:mx-0 lg:mt-0 lg:py-8">
            <Reveal className="w-full rounded-2xl border border-foreground/5 bg-background p-6 sm:p-8 lg:p-10" y={60} delay={0.2}>
              <form className="space-y-5" onSubmit={onSubmit} aria-label="Formular de programare">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field id="name" label={L.name} icon={<UserIcon size={16} aria-hidden />}>
                    <input className={`${input} pl-10 pr-4`} type="text" placeholder={P.name} id="name" name="name" required autoComplete="name" />
                  </Field>
                  <Field id="phone" label={L.phone} icon={<PhoneIcon size={16} aria-hidden />}>
                    <input className={`${input} pl-10 pr-4`} type="tel" placeholder={P.phone} id="phone" name="phone" required autoComplete="tel" />
                  </Field>
                </div>
                <Field id="email" label={L.email} icon={<EnvelopeIcon size={16} aria-hidden />}>
                  <input className={`${input} pl-10 pr-4`} type="email" placeholder={P.email} id="email" name="email" required autoComplete="email" />
                </Field>
                <Field id="service" label={L.service}>
                  <select className={`${input} cursor-pointer appearance-none px-4`} id="service" name="service" required defaultValue="">
                    <option value="" disabled>{P.service}</option>
                    {SERVICE_ITEMS.map((s) => <option key={s.title}>{s.title}</option>)}
                  </select>
                </Field>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field id="date" label={L.date} icon={<CalendarBlankIcon size={16} aria-hidden />}>
                    <input className={`${input} pl-10 pr-4`} type="date" id="date" name="date" required min={min} />
                  </Field>
                  <Field id="time" label={L.time} icon={<ClockIcon size={16} aria-hidden />}>
                    <select className={`${input} cursor-pointer appearance-none pl-10 pr-4`} id="time" name="time" required defaultValue="">
                      <option value="" disabled>{P.time}</option>
                      {BOOKING.times.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </Field>
                </div>
                <Field id="notes" label={L.notes} optional top icon={<ChatTextIcon size={16} aria-hidden />}>
                  <textarea className={`${input} resize-none pl-10 pr-4`} id="notes" name="notes" rows={3} placeholder={P.notes} aria-describedby="notes-hint" />
                  <p id="notes-hint" className="mt-2 font-body text-xs text-foreground/50">{BOOKING.notesHint}</p>
                </Field>
                <button className={btn('primary', 'w-full')} type="submit">{BOOKING.submit}</button>
                <label htmlFor="privacy" className="flex cursor-pointer items-start justify-center gap-2 font-body text-xs text-foreground/50">
                  <input id="privacy" name="privacy" type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-primary" />
                  <span>{BOOKING.privacyBefore} <a className="underline hover:text-primary" href={LEGAL_LINKS.privacy} target="_blank" rel="noopener">{BOOKING.privacyLink}</a> {BOOKING.privacyAfter}</span>
                </label>
                <AnimatePresence>
                  {sent && (
                    <motion.p role="status" className="rounded-lg bg-primary/10 p-4 text-center font-body text-sm text-primary-dark" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      {BOOKING.success}
                    </motion.p>
                  )}
                </AnimatePresence>
              </form>
            </Reveal>
          </div>
          <CurtainImage src={BOOKING.image.src} alt={BOOKING.image.alt} className="order-1 h-[300px] rounded-2xl sm:h-[400px] lg:order-2 lg:-my-2 lg:h-auto" />
        </div>
      </div>
    </section>
  );
}
