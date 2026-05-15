/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        tnf: {
          bg: 'var(--tnf-bg)',
          surface1: 'var(--tnf-surface-1)',
          surface2: 'var(--tnf-surface-2)',
          surface3: 'var(--tnf-surface-3)',
          fg1: 'var(--tnf-fg-1)',
          fg2: 'var(--tnf-fg-2)',
          fg3: 'var(--tnf-fg-3)',
          fg4: 'var(--tnf-fg-4)',
          red: 'var(--tnf-brand-red)',
          orange: 'var(--tnf-brand-orange)',
          success: 'var(--tnf-success)',
          danger: 'var(--tnf-danger)',
          info: 'var(--tnf-info)',
        },
      },
      borderRadius: {
        xs: '6px',
        sm: '10px',
        md: '14px',
        lg: '18px',
        xl: '24px',
        '2xl': '32px',
        pill: '999px',
      },
      boxShadow: {
        xs: '0 1px 2px rgba(10,10,11,0.04)',
        sm: '0 2px 8px rgba(10,10,11,0.06)',
        md: '0 8px 24px rgba(10,10,11,0.08)',
        lg: '0 16px 48px rgba(10,10,11,0.10)',
        xl: '0 24px 80px rgba(10,10,11,0.14)',
        accent: '0 12px 32px rgba(255,45,85,0.28)',
      },
      transitionTimingFunction: {
        ios: 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
      transitionDuration: {
        140: '140ms',
        240: '240ms',
        420: '420ms',
        520: '520ms',
      },
      maxWidth: {
        app: '428px',
      },
    },
  },
  plugins: [],
};
