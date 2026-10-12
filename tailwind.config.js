/** @type {import('tailwindcss').Config} */
// Every colour is a CSS variable (see src/styles/tokens.css) holding an
// "R G B" triplet, so `bg-accent/10`-style opacity modifiers keep working and
// light/dark switch by swapping variables rather than duplicating classes.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: token('canvas'),
        surface: token('surface'),
        raised: token('raised'),
        sunken: token('sunken'),
        line: token('line'),
        'line-strong': token('line-strong'),
        ink: token('ink'),
        'ink-2': token('ink-2'),
        'ink-3': token('ink-3'),
        accent: token('accent'),
        'accent-ink': token('accent-ink'),
        'on-accent': token('on-accent'),
        ok: token('ok'),
        warn: token('warn'),
        bad: token('bad'),
        info: token('info'),
      },
      fontFamily: {
        sans: ['"Geist Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono Variable"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        '2xs': ['11px', { lineHeight: '14px', letterSpacing: '0.02em' }],
        xs: ['12px', { lineHeight: '16px' }],
        sm: ['13px', { lineHeight: '18px' }],
        base: ['14px', { lineHeight: '20px' }],
        md: ['16px', { lineHeight: '22px' }],
        lg: ['20px', { lineHeight: '26px', letterSpacing: '-0.01em' }],
        xl: ['28px', { lineHeight: '32px', letterSpacing: '-0.02em' }],
        '2xl': ['40px', { lineHeight: '44px', letterSpacing: '-0.03em' }],
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '6px',
        md: '6px',
        lg: '10px',
        xl: '14px',
      },
      boxShadow: {
        // Tactile control: inner top highlight + a crisp bottom edge.
        key: 'inset 0 1px 0 rgb(255 255 255 / 0.10), 0 1px 0 rgb(var(--shadow) / 0.10), 0 1px 2px rgb(var(--shadow) / 0.08)',
        'key-accent': 'inset 0 1px 0 rgb(255 255 255 / 0.22), 0 1px 0 rgb(var(--accent-deep) / 1), 0 2px 4px rgb(var(--accent) / 0.25)',
        panel: '0 1px 0 rgb(var(--shadow) / 0.04), 0 1px 3px rgb(var(--shadow) / 0.05)',
        pop: '0 12px 32px -8px rgb(var(--shadow) / 0.28), 0 2px 6px rgb(var(--shadow) / 0.10)',
      },
      transitionDuration: { DEFAULT: '140ms' },
      keyframes: {
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        'pulse-ring': {
          '0%': { boxShadow: '0 0 0 0 rgb(var(--accent) / 0.45)' },
          '80%,100%': { boxShadow: '0 0 0 6px rgb(var(--accent) / 0)' },
        },
        'slide-in': { from: { transform: 'translateX(16px)', opacity: 0 }, to: { transform: 'none', opacity: 1 } },
        'fade-in': { from: { opacity: 0 }, to: { opacity: 1 } },
        'pop-in': { from: { transform: 'translateY(-4px) scale(0.98)', opacity: 0 }, to: { transform: 'none', opacity: 1 } },
      },
      animation: {
        shimmer: 'shimmer 1.4s infinite',
        'pulse-ring': 'pulse-ring 1.8s ease-out infinite',
        'slide-in': 'slide-in 180ms cubic-bezier(.2,.8,.2,1)',
        'fade-in': 'fade-in 140ms ease-out',
        'pop-in': 'pop-in 140ms cubic-bezier(.2,.8,.2,1)',
      },
      zIndex: { 60: '60', 70: '70', 80: '80', 90: '90', 100: '100' },
    },
  },
  plugins: [],
};
