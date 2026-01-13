import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'arena-deep': 'var(--color-arena-deep)',
        'arena-abyss': 'var(--color-arena-abyss)',
        'volt': {
          50: 'var(--color-volt-50)',
          100: 'var(--color-volt-100)',
          200: 'var(--color-volt-200)',
          300: 'var(--color-volt-300)',
          400: 'var(--color-volt-400)',
          500: 'var(--color-volt-500)',
          600: 'var(--color-volt-600)',
          700: 'var(--color-volt-700)',
        },
        'court': {
          50: 'var(--color-court-50)',
          100: 'var(--color-court-100)',
          200: 'var(--color-court-200)',
          300: 'var(--color-court-300)',
          400: 'var(--color-court-400)',
          500: 'var(--color-court-500)',
          600: 'var(--color-court-600)',
          700: 'var(--color-court-700)',
          800: 'var(--color-court-800)',
          900: 'var(--color-court-900)',
        },
      },
    },
  },
  plugins: [],
}

export default config
