import type { Config } from 'tailwindcss';
import tailwindcssAnimate from 'tailwindcss-animate';
import typography from '@tailwindcss/typography';

const config = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}'],
  prefix: '',
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      fontFamily: {
        sans: [
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'Apple SD Gothic Neo',
          'Arial',
          'sans-serif',
        ],
      },
      maxWidth: {
        content: '1280px',
      },
      colors: {
        border: 'hsl(var(--border) / <alpha-value>)',
        input: 'hsl(var(--input) / <alpha-value>)',
        ring: 'hsl(var(--ring) / <alpha-value>)',
        background: 'hsl(var(--background) / <alpha-value>)',
        foreground: 'hsl(var(--foreground) / <alpha-value>)',
        forest: 'hsl(var(--forest) / <alpha-value>)',
        sage: 'hsl(var(--sage) / <alpha-value>)',
        cream: 'hsl(var(--cream) / <alpha-value>)',
        coral: 'hsl(var(--coral) / <alpha-value>)',
        peach: 'hsl(var(--peach) / <alpha-value>)',
        surface: {
          DEFAULT: 'hsl(var(--surface) / <alpha-value>)',
          secondary: 'hsl(var(--surface-secondary) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'hsl(var(--ink) / <alpha-value>)',
          secondary: 'hsl(var(--ink-secondary) / <alpha-value>)',
          muted: 'hsl(var(--ink-muted) / <alpha-value>)',
          inverse: 'hsl(var(--ink-inverse) / <alpha-value>)',
        },
        category: {
          sports: {
            DEFAULT: 'hsl(var(--category-sports) / <alpha-value>)',
            bg: 'hsl(var(--category-sports-bg) / <alpha-value>)',
            foreground:
              'hsl(var(--category-sports-foreground) / <alpha-value>)',
          },
          intellectual: {
            DEFAULT: 'hsl(var(--category-intellectual) / <alpha-value>)',
            bg: 'hsl(var(--category-intellectual-bg) / <alpha-value>)',
            foreground:
              'hsl(var(--category-intellectual-foreground) / <alpha-value>)',
          },
          artistic: {
            DEFAULT: 'hsl(var(--category-artistic) / <alpha-value>)',
            bg: 'hsl(var(--category-artistic-bg) / <alpha-value>)',
            foreground:
              'hsl(var(--category-artistic-foreground) / <alpha-value>)',
          },
        },
        primary: {
          DEFAULT: 'hsl(var(--primary) / <alpha-value>)',
          foreground: 'hsl(var(--primary-foreground) / <alpha-value>)',
          light: 'hsl(var(--primary-light) / <alpha-value>)',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary) / <alpha-value>)',
          foreground: 'hsl(var(--secondary-foreground) / <alpha-value>)',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive) / <alpha-value>)',
          foreground: 'hsl(var(--destructive-foreground) / <alpha-value>)',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted) / <alpha-value>)',
          foreground: 'hsl(var(--muted-foreground) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent) / <alpha-value>)',
          foreground: 'hsl(var(--accent-foreground) / <alpha-value>)',
          light: 'hsl(var(--accent-light) / <alpha-value>)',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover) / <alpha-value>)',
          foreground: 'hsl(var(--popover-foreground) / <alpha-value>)',
        },
        card: {
          DEFAULT: 'hsl(var(--card) / <alpha-value>)',
          foreground: 'hsl(var(--card-foreground) / <alpha-value>)',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [tailwindcssAnimate, typography],
} satisfies Config;

export default config;
