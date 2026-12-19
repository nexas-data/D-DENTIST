'use client';

import { CaretDownIcon, EnvelopeIcon, FacebookLogoIcon, InstagramLogoIcon, ListIcon, PhoneIcon, ToothIcon, XIcon } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState, type MouseEvent } from 'react';
import { BRAND, CONTACT, NAV, SOCIAL } from '../lib/content';
import { btn } from './ui';

export function Logo({ href = "#acasa" }: { href?: string }) {
  return (
    <a className="flex items-center" href={href} aria-label={`${BRAND} – acasă`}>
      <div className="flex items-center gap-2">
        <ToothIcon size={32} weight="fill" className="text-primary" aria-hidden />
        <div className="flex flex-col">
          <span className="text-xl font-ui font-semibold leading-tight text-foreground">{BRAND}</span>
        </div>
      </div>
    </a>
  );
}

const linkCls = 'text-sm font-body font-medium text-foreground/70 transition-colors duration-fast hover:text-foreground';

function Dropdown({ label, items }: { label: string; items: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button className={`flex items-center gap-1 ${linkCls}`} aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((o) => !o)}>
        {label}
        <CaretDownIcon size={16} className={`transition-transform duration-fast ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      {open && (
        <div className="absolute -left-6 top-full z-50 animate-dropdown pt-4">
          <div className="min-w-[280px] overflow-hidden rounded-xl bg-background shadow-xl backdrop-blur-md">
            {items.map((it) => (
              <a key={it.label} className="block px-6 py-4 transition-colors duration-fast hover:bg-foreground/5" href={it.href} onClick={() => setOpen(false)}>
                <div className="text-sm font-medium text-foreground">{it.label}</div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MobileGroup({ label, items, onNavigate }: { label: string; items: { label: string; href: string }[]; onNavigate: (e: MouseEvent<HTMLAnchorElement>) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button className="flex w-full items-center justify-between py-3 text-foreground transition-colors duration-fast hover:text-primary" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {label}
        <CaretDownIcon size={16} className={`transition-transform duration-fast ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden pl-4">
            {items.map((it) => (
              <li key={it.label}><a className="block py-2 text-sm text-foreground/70 hover:text-primary" href={it.href} onClick={onNavigate}>{it.label}</a></li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  // Pe mobil: închide meniul, apoi derulează (animația de închidere ar anula derularea smooth a browserului).
  const close = (e: MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute('href') ?? '';
    setOpen(false);
    if (!href.startsWith('#')) return;
    e.preventDefault();
    window.setTimeout(() => {
      const el = document.getElementById(href.slice(1));
      if (!el) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      history.replaceState(null, '', href);
    }, 280);
  };

  return (
    <header className={`fixed top-0 z-50 w-full transition-all duration-normal ${scrolled || open ? 'bg-background/80 shadow-sm backdrop-blur-md' : 'bg-transparent'}`}>
      <div className="bg-primary">
        <div className="container mx-auto flex items-center justify-between px-4 py-2 text-sm">
          <div className="flex items-center gap-6">
            <a className="flex items-center gap-2 text-white/80 transition-colors duration-fast hover:text-white" href={CONTACT.phoneHref} aria-label={`Telefon ${CONTACT.phoneDisplay}`}>
              <PhoneIcon size={16} weight="fill" aria-hidden /><span className="hidden sm:inline">{CONTACT.phoneDisplay}</span>
            </a>
            <a className="flex items-center gap-2 text-white/80 transition-colors duration-fast hover:text-white" href={`mailto:${CONTACT.email}`} aria-label={`Email ${CONTACT.email}`}>
              <EnvelopeIcon size={16} weight="fill" aria-hidden /><span className="hidden md:inline">{CONTACT.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden text-white/80 lg:inline">{CONTACT.weekdayHours}</span>
            <div className="flex gap-3">
              <a className="text-white/80 transition-colors duration-fast hover:text-white" href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookLogoIcon size={20} weight="fill" aria-hidden /></a>
              <a className="text-white/80 transition-colors duration-fast hover:text-white" href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramLogoIcon size={20} weight="fill" aria-hidden /></a>
            </div>
          </div>
        </div>
      </div>
      <nav className="container mx-auto px-4" aria-label="Navigare principală">
        <div className="flex h-20 items-center justify-between">
          <Logo />
          <ul className="hidden items-center gap-8 lg:flex">
            {NAV.links.map((l) => <li key={l.label} className="relative"><a className={linkCls} href={l.href}>{l.label}</a></li>)}
            <li className="relative"><Dropdown {...NAV.services} /></li>
            <li className="relative"><Dropdown {...NAV.pages} /></li>
            <li className="relative"><a className={linkCls} href={NAV.contact.href}>{NAV.contact.label}</a></li>
          </ul>
          <div className="flex items-center gap-4">
            <a className={btn('dark', 'hidden md:inline-flex')} href="#programare">{NAV.cta}</a>
            <button className="text-foreground lg:hidden" aria-label={open ? 'Închide meniul' : 'Deschide meniul'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              {open ? <XIcon size={24} aria-hidden /> : <ListIcon size={24} aria-hidden />}
            </button>
          </div>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-t border-foreground/10 bg-background lg:hidden"
          >
            <ul className="container mx-auto max-h-[calc(100vh-160px)] overflow-y-auto px-4 py-4">
              {NAV.links.map((l) => <li key={l.label}><a className="block py-3 text-foreground transition-colors duration-fast hover:text-primary" href={l.href} onClick={close}>{l.label}</a></li>)}
              <li><MobileGroup {...NAV.services} onNavigate={close} /></li>
              <li><MobileGroup {...NAV.pages} onNavigate={close} /></li>
              <li><a className="block py-3 text-foreground transition-colors duration-fast hover:text-primary" href={NAV.contact.href} onClick={close}>{NAV.contact.label}</a></li>
              <li className="pt-4"><a className={btn('dark', 'w-full')} href="#programare" onClick={close}>{NAV.cta}</a></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
