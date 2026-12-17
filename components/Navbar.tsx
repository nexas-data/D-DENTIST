'use client';

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useEffect, useState } from 'react';
import { BRAND, CONTACT, NAV } from '../lib/content';
import { Button, EASE } from './ui';

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#acasa" className="flex items-center gap-2.5" aria-label={`${BRAND} – acasă`}>
      <span className={`grid h-10 w-10 place-items-center rounded-xl ${light ? 'bg-white text-primary' : 'bg-primary text-white'}`}>
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
          <path d="M12 5.5C10.6 4.3 8.9 3.6 7 3.6 4.2 3.6 2.5 5.8 2.5 8.6c0 2.5 1 4.3 1.8 6.6.7 2.1 1 5.2 2.9 5.2 1.6 0 1.8-2.4 2.3-4.2.4-1.5 1.1-2.4 2.5-2.4s2.1.9 2.5 2.4c.5 1.8.7 4.2 2.3 4.2 1.9 0 2.2-3.1 2.9-5.2.8-2.3 1.8-4.1 1.8-6.6 0-2.8-1.7-5-4.5-5-1.9 0-3.6.7-5 1.9Z" />
        </svg>
      </span>
      <span className={`font-heading text-[22px] font-extrabold tracking-[-0.02em] ${light ? 'text-white' : 'text-ink'}`}>{BRAND}</span>
    </a>
  );
}

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#acasa');

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 20);
    setHidden(y > 400 && y > prev && !open);
  });

  // evidențiază linkul secțiunii curente
  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      animate={{ y: hidden ? '-110%' : '0%' }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <div className={`transition-all duration-500 ease-smooth ${scrolled ? 'bg-white/85 shadow-soft backdrop-blur-xl' : 'bg-transparent'}`}>
        <nav className={`mx-auto flex max-w-site items-center justify-between px-5 transition-all duration-500 md:px-8 ${scrolled ? 'h-[72px]' : 'h-[88px]'}`}>
          <Logo />
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors duration-300 hover:text-primary ${active === item.href ? 'text-primary' : 'text-ink'}`}
                >
                  {item.label}
                  {active === item.href && (
                    <motion.span layoutId="nav-dot" className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary" />
                  )}
                </a>
              </li>
            ))}
          </ul>
          <div className="hidden items-center gap-4 lg:flex">
            <a href={CONTACT.phoneHref} className="text-[15px] font-semibold text-ink transition-colors hover:text-primary">
              {CONTACT.phoneDisplay}
            </a>
            <Button href="#programare">Programează-te</Button>
          </div>
          <button
            className="relative z-[60] grid h-11 w-11 place-items-center rounded-full bg-ink text-white lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Închide meniul' : 'Deschide meniul'}
            aria-expanded={open}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-0.5 w-5 bg-current transition-all duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-current transition-all duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[55] flex flex-col bg-white px-5 pb-10 pt-28 lg:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 42px) 44px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 42px) 44px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 42px) 44px)' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <ul className="flex flex-col gap-2">
              {NAV.map((item, i) => (
                <motion.li key={item.href} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05, ease: EASE }}>
                  <a href={item.href} onClick={() => setOpen(false)} className="block py-2 font-heading text-[32px] font-bold text-ink">
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-4">
              <a href={CONTACT.phoneHref} className="text-lg font-semibold text-ink">{CONTACT.phoneDisplay}</a>
              <Button href="#programare" onClick={() => setOpen(false)}>Programează-te</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
