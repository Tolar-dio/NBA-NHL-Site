import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // NBA Theme
        nba: {
          primary: '#1D428A',
          secondary: '#C8102E',
          accent: '#FDB927',
          court: '#CD853F',
          courtLine: '#FFFFFF',
          dark: '#0C1B3A',
          surface: '#17275A',
        },
        // NHL Theme
        nhl: {
          primary: '#000000',
          secondary: '#A2AAAD',
          accent: '#009CDC',
          ice: '#E8F4FD',
          iceBlue: '#B8D8E8',
          dark: '#0A1628',
          surface: '#141E33',
        },
        // Shared
        surface: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'nba-court': "url('/patterns/nba-court.svg')",
        'nhl-rink': "url('/patterns/nhl-rink.svg')",
        'nba-gradient': 'linear-gradient(135deg, #1D428A 0%, #C8102E 100%)',
        'nhl-gradient': 'linear-gradient(135deg, #0A1628 0%, #009CDC 100%)',
      },
      animation: {
        'pulse-live': 'pulse-live 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.3s ease-out',
        'fade-in': 'fade-in 0.3s ease-out',
      },
      keyframes: {
        'pulse-live': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
