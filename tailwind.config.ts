import type { Config } from 'tailwindcss';

/**
 * Tokenii de design D DENT. Toate culorile / fonturile / razele sunt centralizate aici
 * (vezi SPEC.md). Schimbă valorile aici pentru a ajusta întreg site-ul.
 */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1.25rem', md: '2rem' } },
    extend: {
      colors: {
        ink: '#0B2530',        // titluri, text principal
        body: '#4A5D66',       // paragrafe
        primary: { DEFAULT: '#0E6E6A', dark: '#0A524F', light: '#E3F2EF' },
        accent: '#9FE0D1',     // accent mentă
        surface: '#F4F8F7',    // fundal secțiuni alternante
        line: '#DCE6E4',       // borduri
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1240px' },
      borderRadius: { card: '20px', xl2: '28px' },
      boxShadow: {
        card: '0 10px 30px -12px rgba(11,37,48,0.18)',
        soft: '0 4px 14px rgba(11,37,48,0.08)',
      },
      transitionTimingFunction: { smooth: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
      animation: { marquee: 'marquee 30s linear infinite' },
    },
  },
  plugins: [],
};
export default config;
