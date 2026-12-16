import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-plus-jakarta)', 'system-ui', 'sans-serif'],
        display: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
      },
      colors: {
        canvas: 'var(--color-canvas)',
        surface: 'var(--color-surface)',
        ink: {
          DEFAULT: 'var(--color-ink)',
          soft: 'var(--color-ink-soft)',
          muted: 'var(--color-ink-muted)',
          faint: 'var(--color-ink-faint)',
        },
        line: 'var(--color-line)',
        cream: {
          50: 'var(--color-cream-50)',
          100: 'var(--color-cream-100)',
          200: 'var(--color-cream-200)',
        },
        primary: {
          50: 'var(--color-primary-50)',
          100: '#DCFCE7',
          400: '#4ADE80',
          500: '#22C55E',
          600: '#177846',
          700: 'var(--color-primary-700)',
          800: '#115E37',
          900: '#0D4A2B',
        },
        bumi: {
          500: '#A17765',
          600: 'var(--color-bumi-600)',
          700: 'var(--color-bumi-700)',
          800: 'var(--color-bumi-800)',
        },
        gold: {
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#EAB308',
          500: '#D1A614',
        },
        langit: {
          300: '#93C5FD',
          500: '#3B82F6',
        },
      },
      boxShadow: {
        card: '0 2px 12px -2px rgba(20, 35, 27, 0.05)',
        lift: '0 16px 40px -8px rgba(20, 35, 27, 0.16)',
      },
    },
  },
  plugins: [],
};

export default config;