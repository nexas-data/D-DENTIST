import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Inter, Onest } from 'next/font/google';
import './globals.css';

// „DDent Serif” = Ovo (SIL OFL 1.1) completat cu ă/ș/ț — vezi scripts/patch-ovo.py și app/fonts/OFL.txt
const heading = localFont({ src: './fonts/ddent-serif.woff2', weight: '400', variable: '--font-heading', display: 'swap', fallback: ['Georgia', 'serif'] });
const body = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-body', display: 'swap' });
const ui = Onest({ subsets: ['latin', 'latin-ext'], variable: '--font-ui', display: 'swap' });

export const metadata: Metadata = {
  title: 'D DENT – Clinică stomatologică',
  description: 'D DENT – clinică stomatologică modernă: stomatologie estetică, implanturi, urgențe, ortodonție, prevenție și albire dentară. Programează-te online.',
  other: { 'claude:search': 'Site de prezentare pentru clinica dentară D DENT, în limba română. Vizitatorii citesc despre servicii, echipă, prețuri și pot completa un formular de programare. Design luminos alb-albastru, titluri serif, carusel curbat de imagini, slider înainte/după și FAQ acordeon. Landing page pentru cabinet stomatologic.' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#155dfc' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${heading.variable} ${body.variable} ${ui.variable}`}>
      <body>{children}</body>
    </html>
  );
}
