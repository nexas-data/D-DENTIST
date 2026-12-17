'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ABOUT, CONTACT, HERO, MARQUEE, MISSION, SERVICES } from '../lib/content';
import { ArrowIcon, Button, Check, Counter, EASE, Eyebrow, Reveal, RevealImage, SectionHeading } from './ui';

/* 1. HERO */
export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '12%']);
  const words = HERO.title.split(' ');

  return (
    <section id="acasa" ref={ref} className="relative overflow-hidden bg-surface pb-16 pt-[120px] md:pb-24 md:pt-[150px]">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-accent/30 blur-3xl" />
      <div className="relative mx-auto grid max-w-site items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
            <Eyebrow>{HERO.eyebrow}</Eyebrow>
          </motion.div>
          <h1 className="mt-5 font-heading text-[44px] font-extrabold leading-[1.04] tracking-[-0.03em] text-ink sm:text-[56px] lg:text-[68px]">
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.08, ease: EASE }}
                >
                  {w}{i < words.length - 1 ? '\u00A0' : ''}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="mt-6 max-w-[520px] text-[17px] leading-[1.65] text-body md:text-[18px]"
            initial={reduce ? false : { y: 24 }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
          >
            {HERO.subtitle}
          </motion.p>
          <motion.div
            className="mt-9 flex flex-wrap items-center gap-4"
            initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.65, ease: EASE }}
          >
            <Button href="#programare">{HERO.primary}</Button>
            <a href={CONTACT.phoneHref} className="group flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 bg-white text-primary transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" /></svg>
              </span>
              <span className="leading-tight">
                <span className="block text-[13px] text-body">Sună-ne direct</span>
                <span className="block text-[16px] font-semibold text-ink">{CONTACT.phoneDisplay}</span>
              </span>
            </a>
          </motion.div>
        </div>

        <motion.div
          className="relative"
          initial={reduce ? false : { scale: 0.94 }} animate={{ scale: 1 }} transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
        >
          <div className="relative aspect-[640/760] overflow-hidden rounded-xl2">
            <motion.img src="images/hero-main.svg" alt="Medic D DENT cu un pacient" style={{ y: imgY, scale: 1.12 }} className="h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 to-transparent" />
          </div>
          <motion.div
            className="absolute -left-4 bottom-8 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-card sm:-left-10"
            initial={reduce ? false : { opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
          >
            <div className="flex -space-x-3">
              {[1, 2, 3].map((n) => (
                <img key={n} src={`images/hero-badge-avatar-${n}.svg`} alt="" className="h-10 w-10 rounded-full border-2 border-white object-cover" />
              ))}
            </div>
            <span className="text-[14px] font-semibold text-ink">{HERO.badge}</span>
          </motion.div>
          <motion.div
            className="absolute -right-2 top-8 rounded-2xl bg-primary px-5 py-4 text-white shadow-card sm:-right-6"
            initial={reduce ? false : { opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.05, ease: EASE }}
          >
            <span className="block font-heading text-[28px] font-extrabold leading-none">98%</span>
            <span className="text-[13px] text-white/80">rată de satisfacție</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* 2. BANDĂ MISIUNE */
export function Mission() {
  return (
    <section className="bg-ink py-20 md:py-28">
      <div className="mx-auto max-w-[960px] px-5 text-center md:px-8">
        <Reveal><Eyebrow light>{MISSION.eyebrow}</Eyebrow></Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 font-heading text-[24px] font-semibold leading-[1.4] tracking-[-0.01em] text-white md:text-[34px]">
            „{MISSION.text}”
          </p>
        </Reveal>
        <Reveal delay={0.2} className="mt-10 flex items-center justify-center gap-4">
          <img src="images/founder-signature.svg" alt={MISSION.name} className="h-14 w-14 rounded-full object-cover" />
          <div className="text-left">
            <span className="block font-heading text-[18px] font-bold text-white">{MISSION.name}</span>
            <span className="text-[14px] text-white/60">{MISSION.role}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* 3. DESPRE NOI */
export function About() {
  return (
    <section id="despre" className="py-20 md:py-32">
      <div className="mx-auto grid grid-cols-1 max-w-site items-center gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="relative pb-16 pr-10 sm:pr-24">
          <RevealImage src="images/about-1.svg" alt="Cabinetul D DENT" className="aspect-[600/720] rounded-xl2" />
          <div className="absolute bottom-0 right-0 w-[48%] rounded-xl2 border-[6px] border-white bg-white shadow-card">
            <RevealImage src="images/about-2.svg" alt="Tratament stomatologic" className="aspect-[420/500] rounded-[22px]" />
          </div>
        </div>
        <div>
          <SectionHeading eyebrow={ABOUT.eyebrow} title={ABOUT.title} />
          {ABOUT.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.05}><p className="mt-5 text-[17px] leading-[1.7] text-body">{p}</p></Reveal>
          ))}
          <ul className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {ABOUT.points.map((pt, i) => (
              <Reveal as="li" key={pt} delay={0.05 * i} y={20} className="flex items-center gap-3 text-[16px] font-medium text-ink">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary-light text-primary"><Check className="h-3.5 w-3.5" /></span>
                {pt}
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.2} className="mt-10"><Button href="#servicii">{ABOUT.cta}</Button></Reveal>
        </div>
      </div>
      <div className="mx-auto mt-20 max-w-site px-5 md:px-8">
        <div className="grid gap-grid-cols-1 6 rounded-xl2 bg-surface p-8 sm:grid-cols-3 md:p-12">
          {ABOUT.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className={`text-center ${i > 0 ? 'sm:border-l sm:border-line' : ''}`}>
              <span className="block font-heading text-[52px] font-extrabold leading-none tracking-[-0.03em] text-primary md:text-[64px]">
                <Counter value={s.value} suffix={s.suffix} />
              </span>
              <span className="mt-3 block text-[16px] font-medium text-body">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 4. SERVICII */
export function Services() {
  return (
    <section id="servicii" className="bg-surface py-20 md:py-32">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <SectionHeading eyebrow={SERVICES.eyebrow} title={SERVICES.title} center />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.items.map((s, i) => (
            <Reveal as="article" key={s.title} delay={(i % 3) * 0.1}
              className="group flex flex-col overflow-hidden rounded-card bg-white shadow-soft transition-all duration-500 ease-smooth hover:-translate-y-2 hover:shadow-card">
              <div className="relative aspect-[640/440] overflow-hidden">
                <img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-110" />
                <div className="absolute inset-0 bg-primary/0 transition-colors duration-500 group-hover:bg-primary/15" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-heading text-[22px] font-bold tracking-[-0.01em] text-ink">{s.title}</h3>
                <p className="mt-3 flex-1 text-[16px] leading-[1.65] text-body">{s.text}</p>
                <a href="#programare" className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-primary">
                  <span className="relative">
                    {SERVICES.cta}
                    <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-smooth group-hover:origin-left group-hover:scale-x-100" />
                  </span>
                  <ArrowIcon className="h-4 w-4 transition-transform duration-500 ease-smooth group-hover:rotate-45" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 5. MARQUEE */
export function Marquee() {
  const items = Array.from({ length: 8 });
  return (
    <section aria-label={MARQUEE} className="overflow-hidden bg-primary py-7 md:py-9">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
            {items.map((_, i) => (
              <span key={i} className="flex items-center whitespace-nowrap font-heading text-[30px] font-bold tracking-[-0.01em] text-white md:text-[44px]">
                {MARQUEE}
                <svg viewBox="0 0 24 24" className="mx-8 h-7 w-7 text-accent md:mx-12 md:h-9 md:w-9" fill="currentColor" aria-hidden>
                  <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
