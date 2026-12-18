import type { Config } from 'tailwindcss';

/**
 * Tokenii de design D DENT — preluați din stilurile computate ale șablonului de referință
 * (vezi SPEC.md). Schimbă valorile aici pentru a ajusta întreg site-ul.
 */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.ts'],
  theme: {
    container: {
      center: true,
      padding: '1rem',
      screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px' },
    },
    extend: {
      colors: {
        primary: { DEFAULT: '#155dfc', dark: '#1447e6', light: '#3080ff' },
        foreground: { DEFAULT: '#0f172b', muted: '#62748e' },
        background: { DEFAULT: '#ffffff', secondary: '#f6f8fa', tertiary: '#e7ebef' },
        border: '#dadfe4',
        slate: { 950: '#020618' },
        marquee: '#e2e8f0',
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', '-apple-system', 'sans-serif'],
        ui: ['var(--font-ui)', 'var(--font-body)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { tight: '-0.025em', wide: '0.025em' },
      lineHeight: { tight: '1.25', snug: '1.375', relaxed: '1.625' },
      borderRadius: { lg: '0.75rem', xl: '1rem', '2xl': '1.5rem', '3xl': '1.5rem' },
      spacing: { 13: '3.25rem' },
      aspectRatio: { '4/3': '4 / 3', '3/4': '3 / 4', '16/10': '16 / 10', '10/7': '10 / 7' },
      boxShadow: {
        sm: '0 1px 2px 0 #0000000d',
        md: '0 4px 6px -1px #0000001a, 0 2px 4px -2px #0000001a',
        lg: '0 10px 15px -3px #0000001a, 0 4px 6px -4px #0000001a',
        xl: '0 20px 25px -5px #0000001a, 0 8px 10px -6px #0000001a',
      },
      transitionDuration: { fast: '150ms', normal: '150ms' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-100%)' } },
        dropdownSlideIn: { '0%': { opacity: '0', transform: 'translateY(-10px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
      animation: {
        'marquee-hero': 'marquee 50.56s linear infinite',
        'marquee-logos': 'marquee 32.4s linear infinite',
        dropdown: 'dropdownSlideIn 0.2s ease-out',
      },
    },
  },
  plugins: [],
};
export default config;
