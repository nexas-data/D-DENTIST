import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const heading = Plus_Jakarta_Sans({ subsets: ['latin', 'latin-ext'], weight: ['500', '600', '700', '800'], variable: '--font-heading', display: 'swap' });
const body = Inter({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700'], variable: '--font-body', display: 'swap' });

export const metadata: Metadata = {
  title: 'D DENT – Clinică stomatologică',
  description: 'D DENT – clinică stomatologică modernă: stomatologie estetică, implanturi, ortodonție, prevenție și albire dentară. Programează-te online.',
  other: { 'claude:search': 'Site de prezentare pentru clinica dentară D DENT, în limba română. Vizitatorii citesc despre servicii, echipă, prețuri și pot completa un formular de programare. Design luminos, verde-turcoaz, cu animații la scroll, bandă marquee și FAQ acordeon. Landing page pentru cabinet stomatologic.' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0E6E6A' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${heading.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
