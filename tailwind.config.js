// @ts-check
const { fontFamily } = require('tailwindcss/defaultTheme')

/** @type {import("tailwindcss/types").Config } */
module.exports = {
  content: [
    './node_modules/pliny/**/*.js',
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,tsx}',
    './components/**/*.{js,ts,tsx}',
    './layouts/**/*.{js,ts,tsx}',
    './data/**/*.mdx',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      lineHeight: {
        11: '2.75rem',
        12: '3rem',
        13: '3.25rem',
        14: '3.5rem',
      },
      fontFamily: {
        sans: ['var(--font-instrument-sans)', ...fontFamily.sans],
      },
      colors: {
        // Values live in css/tailwind.css so the accent can differ between light and dark
        primary: {
          400: 'rgb(var(--primary) / <alpha-value>)',
          500: 'rgb(var(--primary) / <alpha-value>)',
          600: 'rgb(var(--primary-strong) / <alpha-value>)',
        },
        gray: {
          50: '#f7f7fb',
          100: '#eeeff6',
          200: '#dfe1ec',
          300: '#c3c6d8',
          400: '#9a9eb8',
          500: '#666a87',
          600: '#4b4f6a',
          700: '#3a3d57',
          800: '#232641',
          900: '#161933',
          950: '#0d0f22',
        },
      },
      zIndex: {
        60: '60',
        70: '70',
        80: '80',
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            a: {
              color: 'rgb(var(--primary))',
              '&:hover': {
                color: 'rgb(var(--primary-strong))',
              },
              code: { color: 'rgb(var(--primary))' },
            },
            'h1,h2': {
              fontWeight: '700',
              letterSpacing: theme('letterSpacing.tight'),
            },
            h3: {
              fontWeight: '600',
            },
            code: {
              color: 'rgb(var(--primary))',
            },
          },
        },
        invert: {
          css: {
            'h1,h2,h3,h4,h5,h6': {
              color: theme('colors.gray.100'),
            },
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
}
