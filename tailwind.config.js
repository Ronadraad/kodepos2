export default {
  darkMode: ['class', '[data-theme="dark"]'],
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: 'rgb(var(--c-navy) / <alpha-value>)', dark: 'rgb(var(--c-navy-dark) / <alpha-value>)', light: 'rgb(var(--c-navy-light) / <alpha-value>)' },
        gold: { DEFAULT: 'rgb(var(--c-gold) / <alpha-value>)', light: 'rgb(var(--c-gold-light) / <alpha-value>)', dark: 'rgb(var(--c-gold-dark) / <alpha-value>)' },
        cream: { DEFAULT: 'rgb(var(--c-cream) / <alpha-value>)', dark: '#F3EAD5' },
        sand: 'rgb(var(--c-sand) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        white: 'rgb(var(--c-white) / <alpha-value>)',
        panel: 'rgb(var(--c-panel) / <alpha-value>)',
        paper: 'rgb(var(--c-paper) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        'out-soft': 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
}
