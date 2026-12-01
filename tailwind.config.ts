import type { Config } from 'tailwindcss';

const config: Config = {
  // lib/ is scanned too — the shared prose classes (PROSE_CLASS,
  // EDITORIAL_PROSE_CLASS) live in lib/markdown.ts, and their arbitrary
  // variants are only generated if Tailwind sees that file.
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        // Editorial display serif — system serifs only, no web-font fetches.
        display: ['Iowan Old Style', 'Palatino', 'Georgia', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'monospace'],
        // Rhai Plates: EB Garamond for words, Cormorant Garamond for labels.
        garamond: ['"EB Garamond"', 'Garamond', 'Georgia', 'serif'],
        cormorant: ['"Cormorant Garamond"', '"EB Garamond"', 'Garamond', 'serif']
      },
      colors: {
        // cream / ink / accent read CSS variables (defaults in globals.css) so
        // the public site can re-point them at the Rhai Plates palette inside
        // a `.plates` scope without touching the operator dashboard.
        // Warm off-white canvas — Rho-adjacent: paper, not screen.
        cream: {
          DEFAULT: 'rgb(var(--cream) / <alpha-value>)',
          50: 'rgb(var(--cream-50) / <alpha-value>)',
          100: 'rgb(var(--cream) / <alpha-value>)',
          200: 'rgb(var(--cream-200) / <alpha-value>)'
        },
        ink: {
          50: 'rgb(var(--ink-50) / <alpha-value>)',
          100: 'rgb(var(--ink-100) / <alpha-value>)',
          200: 'rgb(var(--ink-200) / <alpha-value>)',
          300: 'rgb(var(--ink-300) / <alpha-value>)',
          400: 'rgb(var(--ink-400) / <alpha-value>)',
          500: 'rgb(var(--ink-500) / <alpha-value>)',
          600: 'rgb(var(--ink-600) / <alpha-value>)',
          700: 'rgb(var(--ink-700) / <alpha-value>)',
          800: 'rgb(var(--ink-800) / <alpha-value>)',
          900: 'rgb(var(--ink-900) / <alpha-value>)'
        },
        accent: {
          DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
          50: 'rgb(var(--accent-50) / <alpha-value>)',
          100: 'rgb(var(--accent-100) / <alpha-value>)',
          500: 'rgb(var(--accent) / <alpha-value>)',
          600: 'rgb(var(--accent-600) / <alpha-value>)'
        },
        // Rhai Plates — the public site's flat palette (heyrhai.com).
        plum: '#3a2a3f',
        brick: '#a8472a',
        blush: '#ebb8b5',
        ochre: '#dfa33a',
        powder: '#8fb0d3',
        sage: '#9fb08a',
        lilac: '#c8b3d6',
        mauve: '#c191a3',
        dot: '#e3743a',
        paper: '#f1e8d8'
      },
      // xs–lg read CSS variables so `.plates` can lift them for Garamond.
      fontSize: {
        xs: ['var(--fs-xs)', { lineHeight: 'var(--lh-xs)' }],
        sm: ['var(--fs-sm)', { lineHeight: 'var(--lh-sm)' }],
        base: ['var(--fs-base)', { lineHeight: 'var(--lh-base)' }],
        lg: ['var(--fs-lg)', { lineHeight: 'var(--lh-lg)' }]
      },
      letterSpacing: {
        eyebrow: '0.14em'
      }
    }
  },
  plugins: []
};

export default config;
