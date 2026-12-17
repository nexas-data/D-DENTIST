'use client';

import { motion, useInView, animate, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Apariție la scroll: fade + translateY, o singură dată. */
export function Reveal({
  children, delay = 0, y = 40, className, as = 'div',
}: { children: ReactNode; delay?: number; y?: number; className?: string; as?: 'div' | 'li' | 'article' }) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}

/** Imagine care se dezvăluie (scale de la 1.15 la 1) la intrarea în viewport. */
export function RevealImage({ src, alt, className = '', imgClass = '', overlay = false }: {
  src: string; alt: string; className?: string; imgClass?: string; overlay?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      initial={reduce ? false : { opacity: 0, clipPath: 'inset(12% 12% 12% 12% round 28px)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.1, ease: EASE }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full object-cover ${imgClass}`}
        initial={reduce ? false : { scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.4, ease: EASE }}
      />
      {overlay && <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/0 to-transparent" />}
    </motion.div>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] ${light ? 'text-accent' : 'text-primary'}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${light ? 'bg-accent' : 'bg-primary'}`} />
      {children}
    </span>
  );
}

export function SectionHeading({ eyebrow, title, center = false, light = false, className = '' }: {
  eyebrow: string; title: string; center?: boolean; light?: boolean; className?: string;
}) {
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-[640px] ${className}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={`mt-4 font-heading text-[34px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[48px] ${light ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
    </Reveal>
  );
}

export function ArrowIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

/** Buton cu tranziția săgeții (iese sus-dreapta, intră de jos-stânga) și umplere la hover. */
export function Button({ href, children, variant = 'primary', className = '', type, onClick }: {
  href?: string; children: ReactNode; variant?: 'primary' | 'outline' | 'light' | 'dark'; className?: string;
  type?: 'submit' | 'button'; onClick?: () => void;
}) {
  const styles = {
    primary: 'bg-primary text-white hover:bg-primary-dark',
    dark: 'bg-ink text-white hover:bg-primary',
    outline: 'border border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-white',
    light: 'bg-white text-ink hover:bg-accent',
  }[variant];
  const iconBg = {
    primary: 'bg-white text-primary', dark: 'bg-white text-ink',
    outline: 'bg-ink text-white group-hover:bg-white group-hover:text-ink', light: 'bg-ink text-white',
  }[variant];
  const inner = (
    <>
      <span>{children}</span>
      <span className={`relative grid h-8 w-8 place-items-center overflow-hidden rounded-full transition-colors duration-300 ${iconBg}`}>
        <ArrowIcon className="h-4 w-4 transition-transform duration-500 ease-smooth group-hover:-translate-y-6 group-hover:translate-x-6" />
        <ArrowIcon className="absolute h-4 w-4 -translate-x-6 translate-y-6 transition-transform duration-500 ease-smooth group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
    </>
  );
  const cls = `group inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-[15px] font-semibold transition-colors duration-300 ease-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${styles} ${className}`;
  if (href) return <a href={href} onClick={onClick} className={cls}>{inner}</a>;
  return <button type={type ?? 'button'} onClick={onClick} className={cls}>{inner}</button>;
}

/** Contor animat 0 → valoare când intră în viewport. */
export function Counter({ value, suffix = '', duration = 2 }: { value: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) { setN(value); return; }
    const c = animate(0, value, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value, duration, reduce]);
  return <span ref={ref}>{n}{suffix}</span>;
}

export function Check({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="m5 12 5 5L20 7" />
    </svg>
  );
}

export function Stars() {
  return (
    <div className="flex gap-1 text-[#F5B83D]" role="img" aria-label="5 din 5 stele">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden>
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </div>
  );
}
