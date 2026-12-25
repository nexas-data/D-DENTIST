'use client';
import { useMotionPreference } from './useMotionPreference';

import { ArrowRightIcon } from '@phosphor-icons/react';
import { animate, useInView } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';

const base =
  'inline-flex items-center justify-center gap-4 rounded-full font-ui font-medium transition-all duration-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-dark h-13 px-8 text-sm',
  dark: 'bg-foreground text-background hover:bg-foreground/90 h-11 px-6 text-sm',
  ghost: 'text-foreground hover:bg-foreground/5 h-13 px-8 text-sm',
  outline: 'border-2 border-primary text-primary hover:bg-primary/10 h-13 px-8 text-sm',
} as const;

export function btn(variant: keyof typeof variants, extra = '') {
  return `${base} ${variants[variant]} ${extra}`;
}

/** Buton-link cu săgeată (ca în șablon: „Text →”). */
export function ArrowButton({ href, children, variant = 'primary', className = '', onClick }: {
  href: string; children: ReactNode; variant?: keyof typeof variants; className?: string; onClick?: () => void;
}) {
  return (
    <a href={href} onClick={onClick} className={btn(variant, className)}>
      {children}
      <ArrowRightIcon size={20} weight="bold" aria-hidden />
    </a>
  );
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`text-primary text-xs font-ui font-semibold uppercase tracking-wide ${className}`}>{children}</div>;
}

export const H2 = 'text-4xl md:text-5xl lg:text-6xl font-heading leading-tight md:leading-tight lg:leading-tight tracking-tight text-foreground';

/** Contor animat 0 → valoare când intră în viewport (cerut explicit pentru statistici). */
export function Counter({ value, suffix = '', duration = 2.6 }: { value: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useMotionPreference();
  const [n, setN] = useState(value);
  const started = useRef(false);
  useEffect(() => { if (!reduce && !started.current) setN(0); }, [reduce]);
  useEffect(() => {
    if (!inView || started.current || reduce) return;
    started.current = true;
    // creștere vizibilă: pornește ușor, urcă uniform și încetinește doar spre final
    animate(0, value, { duration, delay: 0.2, ease: [0.45, 0.05, 0.25, 1], onUpdate: (v) => setN(Math.round(v)) });
  }, [inView, value, reduce]);
  return <span ref={ref} className="tabular-nums">{n}{suffix}</span>;
}

/** Marquee infinit (echivalent react-fast-marquee): două copii ale conținutului care se deplasează. */
export function Marquee({ children, animation, pauseOnHover = false, gradient }: {
  children: ReactNode; animation: string; pauseOnHover?: boolean; gradient?: { color: string; width: number };
}) {
  return (
    <div className={`marquee relative ${pauseOnHover ? 'pause-on-hover' : ''}`}>
      {gradient && (
        <>
          <div className="pointer-events-none absolute inset-y-0 left-0 z-[2]" style={{ width: gradient.width, background: `linear-gradient(to right, ${gradient.color}, transparent)` }} />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-[2]" style={{ width: gradient.width, background: `linear-gradient(to left, ${gradient.color}, transparent)` }} />
        </>
      )}
      <div className={`marquee-track ${animation}`}>{children}</div>
      <div className={`marquee-track ${animation}`} aria-hidden>{children}</div>
    </div>
  );
}
