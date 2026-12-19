'use client';

import { CheckIcon, EnvelopeIcon, FirstAidKitIcon, LinkedinLogoIcon, PhoneIcon, PlayIcon, ShieldCheckIcon, SmileyIcon, SparkleIcon, SunIcon, TwitterLogoIcon, XIcon, ArrowRightIcon } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'framer-motion';
import { Fragment, useEffect, useState } from 'react';
import { ABOUT, CONTACT, HERO, MISSION, SERVICES, TEAM } from '../lib/content';
import { ArrowButton, btn, Counter, Eyebrow, H2, Marquee } from './ui';
import { CurtainImage, ExpandOnScroll, Reveal, RevealGroup, ScrollHighlight, SplitHeading } from './motion';

const CURVE = 'polygon(0% 0%, 10% 3%, 20% 5%, 30% 6.5%, 40% 7.5%, 50% 8%, 60% 7.5%, 70% 6.5%, 80% 5%, 90% 3%, 100% 0%, 100% 100%, 90% 97%, 80% 95%, 70% 93.5%, 60% 92.5%, 50% 92%, 40% 92.5%, 30% 93.5%, 20% 95%, 10% 97%, 0% 100%)';

export function PhoneButton() {
  return (
    <a className={btn('ghost')} href={CONTACT.phoneHref}>
      <PhoneIcon size={20} weight="fill" aria-hidden />
      {CONTACT.phoneDisplay}
    </a>
  );
}

/* 1. HERO + 2. MISIUNE (în șablon fac parte din aceeași secțiune) */
export function Hero() {
  return (
    <section id="acasa" className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background pt-44 md:pt-44 lg:pt-52">
      <div className="container mx-auto">
        <div className="space-y-8 text-center">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-background py-1 pl-1 pr-4 font-ui text-xs font-semibold uppercase tracking-wide text-primary">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                <ToothBadge />
              </div>
              {HERO.eyebrow}
            </div>
            <SplitHeading as="h1" onLoad delay={0.2} text={HERO.title} className="mx-auto max-w-3xl font-heading text-5xl leading-tight tracking-tight text-foreground md:text-7xl md:leading-tight lg:text-8xl lg:leading-tight" />
            <p className="mx-auto max-w-2xl font-body text-lg text-foreground/70">{HERO.subtitle}</p>
          </div>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ArrowButton href="#programare">{HERO.primary}</ArrowButton>
            <PhoneButton />
          </div>
        </div>
      </div>

      <div className="relative mt-16 md:mt-24">
        <div style={{ clipPath: CURVE }}>
          <Marquee animation="animate-marquee-hero">
            {HERO.images.map((im) => (
              <div key={im.src} className="group mx-2 overflow-hidden rounded-lg transition-all duration-300 sm:mx-4 sm:rounded-xl" style={{ width: 'clamp(280px, 80vw, 600px)', height: 'clamp(300px, 56vw, 500px)', aspectRatio: '10 / 7' }}>
                <img className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" src={im.src} alt={im.alt} width={600} height={500} />
              </div>
            ))}
          </Marquee>
        </div>
      </div>

      <div className="container mx-auto mt-24">
        <div className="space-y-20 text-center md:space-y-24">
          <div>
            <Reveal><Eyebrow>{MISSION.eyebrow}</Eyebrow></Reveal>
            <ScrollHighlight text={MISSION.text} className="mx-auto mt-4 max-w-4xl font-heading text-4xl leading-tight tracking-tight text-foreground md:text-5xl md:leading-tight lg:text-6xl lg:leading-tight" />
          </div>
          <Reveal className="relative flex flex-col items-center">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <img className="-rotate-3" src={MISSION.signature} alt="" width={400} height={200} />
            </div>
            <div className="relative z-10 mb-6 h-20 w-20 overflow-hidden rounded-full">
              <img className="h-full w-full object-cover" src={MISSION.avatar} alt={MISSION.name} width={128} height={128} />
            </div>
            <div className="relative z-10 font-heading text-2xl text-foreground">{MISSION.name}</div>
            <div className="relative z-10 mt-2 font-body text-base text-foreground/70">{MISSION.role}</div>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {MISSION.images.map((im, i) => (
              <CurtainImage key={im.src} src={im.src} alt={im.alt} delay={i * 0.15} className="aspect-4/3 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ToothBadge() {
  return (
    <svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor" className="text-primary" aria-hidden>
      <path d="M171.4 32c-17 0-31.9 8.6-43.4 17.1C116.5 40.6 101.6 32 84.6 32 51.6 32 32 63.5 32 93.3c0 29.6 9.5 51.4 18.8 72.5 6.7 15.3 13.6 31.1 17.3 49.6 3.2 16 10.5 24.6 21.6 24.6 17.6 0 22-23.2 25.6-41.9 2.9-15.1 5.6-29.4 12.7-29.4s9.8 14.3 12.7 29.4c3.6 18.7 8 41.9 25.6 41.9 11.1 0 18.4-8.6 21.6-24.6 3.7-18.5 10.6-34.3 17.3-49.6 9.3-21.1 18.8-42.9 18.8-72.5C224 63.5 204.4 32 171.4 32Z" />
    </svg>
  );
}

/* 3. DESPRE NOI */
export function About() {
  return (
    <section id="despre" className="relative overflow-hidden bg-background py-20 md:py-24 lg:py-32">
      <div className="container mx-auto">
        <div>
          <Reveal><Eyebrow>{ABOUT.eyebrow}</Eyebrow></Reveal>
          <SplitHeading text={ABOUT.title} className={`mt-4 ${H2}`} />
        </div>
        <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-5 lg:gap-16">
          <div className="space-y-16 lg:col-span-3">
            <RevealGroup className="space-y-6" y={24}>
              {ABOUT.paragraphs.map((p) => <p key={p} className="font-body text-base leading-relaxed text-foreground/70">{p}</p>)}
            </RevealGroup>
            <RevealGroup as="ul" itemAs="li" className="grid grid-cols-1 gap-3 sm:grid-cols-2" itemClassName="flex items-center gap-3" stagger={0.07} y={16}>
              {ABOUT.points.map((pt) => (
                <Fragment key={pt}>
                  <CheckIcon size={20} className="shrink-0 text-primary" aria-hidden />
                  <span className="font-body text-base font-medium text-foreground">{pt}</span>
                </Fragment>
              ))}
            </RevealGroup>
            <Reveal><ArrowButton href="#servicii">{ABOUT.cta}</ArrowButton></Reveal>
            <div className="h-px bg-foreground/10" />
            <div className="grid grid-cols-2 gap-12 sm:grid-cols-3">
              {ABOUT.stats.map((s) => (
                <div key={s.label}>
                  <div className="font-heading text-5xl text-foreground md:text-6xl"><Counter value={s.value} suffix={s.suffix} /></div>
                  <div className="mt-2 font-body text-base text-foreground/70">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <CurtainImage src={ABOUT.image.src} alt={ABOUT.image.alt} from="bottom" className="h-full min-h-[400px] rounded-2xl lg:col-span-2 lg:min-h-0" />
        </div>
      </div>
    </section>
  );
}

const ICONS = { sparkle: SparkleIcon, kit: FirstAidKitIcon, smiley: SmileyIcon, shield: ShieldCheckIcon, sun: SunIcon } as const;

/* 4. SERVICII + 5. BANDA „Grijă pentru tine, mereu” (video) */
export function Services() {
  const [video, setVideo] = useState(false);
  useEffect(() => {
    if (!video) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setVideo(false);
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [video]);

  return (
    <section id="servicii" className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background py-20 md:py-24 lg:py-32">
      <div className="container mx-auto">
        <div className="space-y-8 text-center">
          <div className="space-y-4">
            <Reveal><Eyebrow>{SERVICES.eyebrow}</Eyebrow></Reveal>
            <SplitHeading text={SERVICES.title} className={`mx-auto max-w-3xl ${H2}`} />
          </div>
          <Reveal delay={0.2}><ArrowButton href="#despre">{SERVICES.cta}</ArrowButton></Reveal>
        </div>
        <RevealGroup className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-3" itemClassName="h-full" stagger={0.08} y={56}>
          {SERVICES.items.map((s) => {
            const Icon = ICONS[s.icon];
            return (
              <div key={s.title} className="group h-full rounded-2xl bg-background p-8 transition-all duration-normal hover:shadow-lg">
                <Icon size={40} className="mb-6 text-primary" aria-hidden />
                <h3 className="mb-3 font-heading text-3xl text-foreground">{s.title}</h3>
                <p className="mb-6 mt-16 font-body text-base text-foreground/70">{s.text}</p>
                <a className="inline-flex items-center gap-2 font-body text-sm font-medium text-primary transition-all duration-fast hover:text-primary-dark group-hover:gap-3" href="#programare">
                  {SERVICES.link}<ArrowRightIcon size={16} weight="bold" aria-hidden />
                </a>
              </div>
            );
          })}
        </RevealGroup>
        <div className="mt-16 lg:mt-20">
          <ExpandOnScroll className="aspect-4/3 md:aspect-video" background={<img className="h-full w-full object-cover" src={SERVICES.video.image} alt={SERVICES.video.alt} loading="lazy" />}>
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 md:gap-6 md:p-12">
              <SplitHeading text={SERVICES.video.title} className="text-center font-heading text-3xl text-white sm:text-4xl md:text-5xl lg:text-6xl" />
              <button onClick={() => setVideo(true)} className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/20 backdrop-blur-sm transition-all duration-normal hover:scale-110 hover:bg-white/30 md:h-20 md:w-20" aria-label="Pornește videoclipul">
                <PlayIcon size={28} weight="fill" className="text-white" aria-hidden />
              </button>
            </div>
          </ExpandOnScroll>
        </div>
      </div>
      <AnimatePresence>
        {video && (
          <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setVideo(false)} role="dialog" aria-modal="true" aria-label={SERVICES.video.title}>
            <motion.div className="relative aspect-video w-full max-w-5xl overflow-hidden rounded-2xl bg-[#C9CFD2]" initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} onClick={(e) => e.stopPropagation()}>
              {SERVICES.video.url ? (
                <iframe className="h-full w-full" src={SERVICES.video.url} title={SERVICES.video.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
              ) : (
                <div className="flex h-full items-center justify-center font-body text-lg font-semibold text-[#6B757A]">VIDEO 1920×1080 — de adăugat</div>
              )}
              <button className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-foreground" onClick={() => setVideo(false)} aria-label="Închide videoclipul"><XIcon size={20} aria-hidden /></button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* 6. ECHIPĂ */
export function Team() {
  return (
    <section id="echipa" className="relative overflow-hidden bg-background pb-20 md:pb-24 lg:pb-32">
      <div className="container mx-auto">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <Reveal><Eyebrow>{TEAM.eyebrow}</Eyebrow></Reveal>
            <SplitHeading text={TEAM.title} className={`mt-4 max-w-xl ${H2}`} />
          </div>
          <ArrowButton href="#echipa" className="shrink-0 self-start md:self-auto">{TEAM.cta}</ArrowButton>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {TEAM.members.map((m, i) => (
            <div key={m.name} className="group relative aspect-3/4 overflow-hidden rounded-2xl">
              <CurtainImage src={m.image} alt={m.name} delay={i * 0.12} from="bottom" className="!absolute inset-0" imgClassName="transition-transform duration-500 group-hover:scale-105" />
              {/* la hover, eticheta devine albastră (idee din Klaas) */}
              <div className="absolute bottom-2 left-2 right-2 z-[2] rounded-xl bg-white p-6 transition-colors duration-300 group-hover:bg-primary [&_h3]:transition-colors [&_p]:transition-colors group-hover:[&_a]:text-white group-hover:[&_h3]:text-white group-hover:[&_p]:text-white/80">
                <div className="flex items-end justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-heading text-xl text-foreground md:text-2xl">{m.name}</h3>
                    <p className="mt-1 truncate font-body text-sm text-foreground/70">{m.role}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                    {/* TODO: linkurile reale ale fiecărui medic */}
                    <a className="text-primary transition-colors duration-fast hover:text-primary/80" href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label={`${m.name} pe LinkedIn`}><LinkedinLogoIcon size={20} weight="fill" aria-hidden /></a>
                    <a className="text-primary transition-colors duration-fast hover:text-primary/80" href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label={`${m.name} pe X`}><TwitterLogoIcon size={20} weight="fill" aria-hidden /></a>
                    <a className="text-primary transition-colors duration-fast hover:text-primary/80" href={`mailto:${CONTACT.email}`} aria-label={`Email ${m.name}`}><EnvelopeIcon size={20} weight="fill" aria-hidden /></a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
