/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FBF8F1',
          100: '#F5EEDD',
          200: '#EBDCB2',
          300: '#DEC687',
          400: '#D4AF6A',
          500: '#C9A24B',
          600: '#B08735',
          700: '#8F6C2A',
          800: '#6E5322',
          900: '#4A3818',
        },
        sand: {
          50: '#FAF7F2',
          100: '#F3EDE3',
          200: '#E6DCCB',
          300: '#D3C3A8',
        },
        charcoal: {
          50: '#F6F6F5',
          100: '#E8E8E6',
          200: '#CFCECB',
          300: '#A8A6A1',
          400: '#7E7C76',
          500: '#5C5A55',
          600: '#44423E',
          700: '#333230',
          800: '#262522',
          900: '#1A1917',
        },
      },
      fontFamily: {
        arabic: ['Tajawal', 'Cairo', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF6A 0%, #F5EEDD 50%, #D4AF6A 100%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out both',
        'fade-in': 'fadeIn 0.5s ease-out both',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
