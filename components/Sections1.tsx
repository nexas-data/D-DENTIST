'use client';

import { CheckIcon, EnvelopeIcon, FirstAidKitIcon, LinkedinLogoIcon, PhoneIcon, PlayIcon, ShieldCheckIcon, SmileyIcon, SparkleIcon, SunIcon, TwitterLogoIcon, XIcon, ArrowRightIcon } from '@phosphor-icons/react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { Fragment, useEffect, useRef, useState } from 'react';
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
    <section id="servicii" className="relative overflow-clip bg-gradient-to-b from-primary/10 to-background py-20 md:py-24 lg:py-32">
      <div className="container mx-auto">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal><Eyebrow>{SERVICES.eyebrow}</Eyebrow></Reveal>
            <SplitHeading text={SERVICES.title} className={`mt-4 max-w-2xl ${H2}`} />
          </div>
          <Reveal delay={0.2} className="shrink-0"><ArrowButton href="#despre">{SERVICES.cta}</ArrowButton></Reveal>
        </div>
        <ServicesShowcase />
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

/* Servicii: imagine fixă (sticky) care se schimbă cu cortină + listă numerotată activată de scroll */
function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const items = SERVICES.items;
  const total = String(items.length).padStart(2, '0');
  return (
    <div className="mt-16 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-16">
      {/* imaginea fixă (doar desktop) */}
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-32 h-[min(70vh,640px)] overflow-hidden rounded-3xl bg-primary">
          <AnimatePresence initial={false}>
            <motion.div
              key={active}
              className="absolute inset-0"
              initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 0.9, ease: [0.77, 0, 0.175, 1] } }}
              exit={{ opacity: 0, transition: { delay: 0.9, duration: 0.01 } }}
            >
              <motion.img className="h-full w-full object-cover" src={items[active].image} alt={items[active].title} initial={{ scale: 1.25 }} animate={{ scale: 1, transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] } }} />
            </motion.div>
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-slate-950/70 via-slate-950/0 to-slate-950/0" />
          <div className="absolute bottom-0 left-0 right-0 z-[2] flex items-end justify-between p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={active} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
                <div className="font-heading text-7xl leading-none text-white">{String(active + 1).padStart(2, '0')}</div>
                <div className="mt-2 font-body text-sm text-white/80">{items[active].title}</div>
              </motion.div>
            </AnimatePresence>
            <div className="font-ui text-sm font-medium text-white/70">/ {total}</div>
          </div>
        </div>
      </div>

      {/* lista */}
      <ol className="lg:col-span-7">
        {items.map((s, i) => (
          <ServiceRow key={s.title} index={i} item={s} active={active === i} onActive={() => setActive(i)} />
        ))}
      </ol>
    </div>
  );
}

function ServiceRow({ index, item, active, onActive }: { index: number; item: (typeof SERVICES.items)[number]; active: boolean; onActive: () => void }) {
  const ref = useRef<HTMLLIElement>(null);
  // devine activ când rândul trece prin banda din mijlocul ecranului
  const inBand = useInView(ref, { margin: '-45% 0px -45% 0px' });
  useEffect(() => { if (inBand) onActive(); }, [inBand]); // eslint-disable-line react-hooks/exhaustive-deps
  const Icon = ICONS[item.icon];
  return (
    <motion.li
      ref={ref}
      onMouseEnter={onActive}
      className="group relative border-t border-foreground/10 py-8 last:border-b lg:py-10"
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* linia albastră care se „umple” pe rândul activ */}
      <span aria-hidden className={`absolute -top-px left-0 h-0.5 w-full origin-left bg-primary transition-transform duration-700 ease-out ${active ? 'scale-x-100' : 'scale-x-0'}`} />
      <div className="flex gap-6 md:gap-10">
        <span className={`pt-2 font-ui text-sm font-semibold tabular-nums transition-colors duration-500 ${active ? 'text-primary' : 'text-foreground/30'}`}>{String(index + 1).padStart(2, '0')}</span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-4">
            <h3 className={`font-heading text-3xl leading-tight transition-colors duration-500 md:text-4xl lg:text-5xl ${active ? 'text-foreground' : 'text-foreground/35'}`}>{item.title}</h3>
            <span className={`mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${active ? 'border-primary bg-primary text-white' : 'border-foreground/15 text-foreground/40'}`}>
              <Icon size={22} aria-hidden />
            </span>
          </div>
          {/* înălțime fixă (fără colaps), ca activarea la scroll să nu „sară” */}
          <div className={`transition-opacity duration-500 ${active ? 'opacity-100' : 'opacity-100 lg:opacity-40'}`}>
            <div>
              <p className="mt-4 max-w-lg font-body text-base leading-relaxed text-foreground/70">{item.text}</p>
              <a className="mt-4 inline-flex items-center gap-2 font-body text-sm font-medium text-primary transition-all duration-fast hover:gap-3 hover:text-primary-dark" href="#programare">
                {SERVICES.link}<ArrowRightIcon size={16} weight="bold" aria-hidden />
              </a>
              {/* pe mobil fiecare serviciu își are poza */}
              <CurtainImage src={item.image} alt={item.title} className="mt-6 aspect-16/10 rounded-2xl lg:hidden" />
            </div>
          </div>
        </div>
      </div>
    </motion.li>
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
