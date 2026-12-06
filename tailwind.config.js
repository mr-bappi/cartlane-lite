/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx}',
    './templates/**/*.php',
    './includes/**/*.php',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--cartlane-font-sans)'],
        display: ['var(--cartlane-font-display)'],
        mono: ['var(--cartlane-font-mono)'],
      },
      fontSize: {
        'cartlane-2xs': 'var(--cartlane-text-2xs)',
        'cartlane-xs': 'var(--cartlane-text-xs)',
        'cartlane-sm': 'var(--cartlane-text-sm)',
        'cartlane-base': 'var(--cartlane-text-base)',
        'cartlane-md': 'var(--cartlane-text-md)',
        'cartlane-lg': 'var(--cartlane-text-lg)',
        'cartlane-xl': 'var(--cartlane-text-xl)',
        'cartlane-2xl': 'var(--cartlane-text-2xl)',
        'cartlane-3xl': 'var(--cartlane-text-3xl)',
        'cartlane-4xl': 'var(--cartlane-text-4xl)',
        'cartlane-data': 'var(--cartlane-text-data)',
      },
      colors: {
        cartlane: {
          primary: 'rgb(var(--cartlane-primary-600-rgb) / <alpha-value>)',
          bg: '#f0f0f1',
          text: '#111827',
          muted: '#6b7280',
          border: '#e5e7eb',
        },
      },
      borderRadius: {
        xl: '0.75rem',
        '2xl': '1rem',
      },
      boxShadow: {
        cartlane: '0 8px 24px rgba(17, 24, 39, 0.08)',
      },
    },
  },
  plugins: [],
};
