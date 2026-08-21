/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB',
          50: '#EFF4FF',
          100: '#DBE6FE',
          200: '#BFD2FE',
          300: '#93B4FD',
          400: '#608BFA',
          500: '#2563EB',
          600: '#1D4FD1',
          700: '#1A3FA8',
          800: '#193685',
          900: '#1A3169',
        },
        secondary: {
          DEFAULT: '#10B981',
          50: '#ECFDF6',
          100: '#D1FAE9',
          500: '#10B981',
          600: '#059669',
          700: '#047857',
        },
        accent: {
          DEFAULT: '#F59E0B',
          50: '#FFFBEB',
          100: '#FEF3C7',
          500: '#F59E0B',
          600: '#D97706',
        },
        danger: {
          DEFAULT: '#EF4444',
          50: '#FEF2F2',
          100: '#FEE2E2',
          500: '#EF4444',
          600: '#DC2626',
        },
        surface: {
          DEFAULT: '#F8FAFC',
          dark: '#0B1220',
          card: '#FFFFFF',
          cardDark: '#131B2E',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        soft: '0 4px 24px -4px rgba(15, 23, 42, 0.08)',
        softLg: '0 12px 40px -8px rgba(15, 23, 42, 0.14)',
        glow: '0 0 0 1px rgba(37, 99, 235, 0.08), 0 8px 30px -6px rgba(37, 99, 235, 0.25)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.6' },
          '80%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        scanline: 'scanline 2.4s ease-in-out infinite',
        pulseRing: 'pulseRing 2.2s cubic-bezier(0.4,0,0.2,1) infinite',
        floatSlow: 'floatSlow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
