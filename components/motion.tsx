'use client';
import { useMotionPreference } from './useMotionPreference';

/* Animații la scroll pentru D DENT.
   - Reveal / RevealGroup: apariție cu ridicare (fade + translate), în cascadă.
   - SplitHeading: titlurile urcă cuvânt cu cuvânt dintr-o „mască” (stil Klaas).
   - CurtainImage: o cortină albastră se retrage, iar imaginea face zoom-out 1.3 → 1 (stil Klaas).
   - ScrollHighlight: textul misiunii se „aprinde” cuvânt cu cuvânt pe măsură ce derulezi.
   - ExpandOnScroll: banda video pornește îngustă și se lărgește până la toată lățimea, cu parallax.
   - ParallaxColumn: coloanele de testimoniale se mișcă în sensuri opuse la scroll.
   Toate respectă „prefers-reduced-motion”. */

import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Children, createElement, useEffect, useRef, useState, type ReactNode } from 'react';

const EASE = [0.16, 1, 0.3, 1] as const;          // ieșire lină
const CURTAIN = [0.77, 0, 0.175, 1] as const;     // accelerare-decelerare (cortină)
const VIEW = { once: true, amount: 0.25 } as const;

/* ---------- Reveal ---------- */
export function Reveal({ children, delay = 0, y = 32, className = '', as = 'div' }: {
  children: ReactNode; delay?: number; y?: number; className?: string; as?: 'div' | 'li' | 'p' | 'figure' | 'article';
}) {
  const reduce = useMotionPreference();
  const M = motion[as];
  if (reduce) return createElement(as, { className }, children);
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={VIEW} transition={{ duration: 0.9, ease: EASE, delay }}>
      {children}
    </M>
  );
}

/** Copiii apar unul după altul (stagger). Fiecare copil direct e învelit într-un element animat. */
export function RevealGroup({ children, className = '', itemClassName = '', stagger = 0.1, y = 40, as = 'div', itemAs = 'div' }: {
  children: ReactNode; className?: string; itemClassName?: string; stagger?: number; y?: number; as?: 'div' | 'ul'; itemAs?: 'div' | 'li';
}) {
  const reduce = useMotionPreference();
  const items = Children.toArray(children);
  if (reduce) return createElement(as, { className }, items.map((c, i) => createElement(itemAs, { key: i, className: itemClassName }, c)));
  const G = motion[as], I = motion[itemAs];
  return (
    <G className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={{ show: { transition: { staggerChildren: stagger } } }}>
      {items.map((c, i) => (
        <I key={i} className={itemClassName} variants={{ hidden: { opacity: 0, y }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } } }}>
          {c}
        </I>
      ))}
    </G>
  );
}

/* ---------- Titluri cu mască ---------- */
export function SplitHeading({ text, className = '', as = 'h2', onLoad = false, delay = 0 }: {
  text: string; className?: string; as?: 'h1' | 'h2'; onLoad?: boolean; delay?: number;
}) {
  const reduce = useMotionPreference();
  if (reduce) return createElement(as, { className }, text);
  const words = text.split(' ');
  const M = motion[as];
  const trigger = onLoad ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, amount: 0.5 } };
  return (
    <M className={className} aria-label={text} initial="hidden" {...trigger} variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}>
      {words.map((w, i) => (
        // pb/-mb lasă loc pentru diacriticele de jos (ș, ț) și literele cu „coadă”
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
          <motion.span className="inline-block" variants={{ hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 1, ease: EASE } } }}>
            {w}
          </motion.span>
          {i < words.length - 1 && '\u00A0'}
        </span>
      ))}
    </M>
  );
}

/* ---------- Cortină + zoom pe imagini ---------- */
export function CurtainImage({ src, alt, className = '', imgClassName = '', delay = 0, from = 'left' }: {
  src: string; alt: string; className?: string; imgClassName?: string; delay?: number; from?: 'left' | 'bottom';
}) {
  const reduce = useMotionPreference();
  const img = <img className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`} src={src} alt={alt} loading="lazy" />;
  if (reduce) return <div className={`relative overflow-hidden ${className}`}>{img}</div>;
  const hidden = from === 'left' ? { x: '0%' } : { y: '0%' };
  const shown = from === 'left' ? { x: '101%' } : { y: '-101%' };
  return (
    <motion.div className={`relative overflow-hidden ${className}`} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
      <motion.div className="absolute inset-0" variants={{ hidden: { scale: 1.3 }, show: { scale: 1, transition: { duration: 1.6, ease: EASE, delay: delay + 0.15 } } }}>
        {img}
      </motion.div>
      <motion.div aria-hidden className="absolute inset-0 z-[1] bg-primary" variants={{ hidden, show: { ...shown, transition: { duration: 1.1, ease: CURTAIN, delay } } }} />
    </motion.div>
  );
}

/* ---------- Text care se „aprinde” la scroll ---------- */
function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

export function ScrollHighlight({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useMotionPreference();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  if (reduce) return <h2 className={className}>{text}</h2>;
  const words = text.split(' ');
  return (
    <h2 ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden>
          <Word progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </h2>
  );
}

/* ---------- Bandă care se lărgește la scroll ---------- */
export function ExpandOnScroll({ children, background, className = '' }: { children: ReactNode; background: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useMotionPreference();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.2'] });
  const inset = useTransform(scrollYProgress, [0, 1], [12, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 16]);
  const clipPath = useTransform([inset, radius], ([i, r]) => `inset(0 ${i}% round ${r}px)`);
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(pass, [0, 1], ['-8%', '8%']);
  if (reduce) return <div className={`relative overflow-hidden rounded-2xl ${className}`}>{background}{children}</div>;
  return (
    <motion.div ref={ref} className={`relative overflow-hidden ${className}`} style={{ clipPath }}>
      <motion.div className="absolute inset-x-0 -inset-y-[10%]" style={{ y }}>{background}</motion.div>
      {children}
    </motion.div>
  );
}

/* ---------- Coloane cu parallax opus ---------- */
export function ParallaxColumn({ children, className = '', distance = 60 }: { children: ReactNode; className?: string; distance?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useMotionPreference();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  // doar pe ecrane late: pe mobil coloanele sunt una sub alta și s-ar suprapune
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const f = () => setWide(mq.matches); f();
    mq.addEventListener('change', f); return () => mq.removeEventListener('change', f);
  }, []);
  // același element mereu (useScroll îl urmărește de la montare); doar deplasarea se activează
  return <motion.div ref={ref} className={className} style={{ y: reduce || !wide ? 0 : y }}>{children}</motion.div>;
}
