/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Paleta litúrgica
        pergaminho: {
          50:  '#FEFCF8',
          100: '#FAF7F0',
          200: '#F0EAD6',
          300: '#E2D5B8',
          400: '#CDB990',
          DEFAULT: '#FAF7F0',
        },
        vinho: {
          50:  '#F9EEF0',
          100: '#F0CDD2',
          200: '#DC9AA4',
          300: '#C46675',
          400: '#A83347',
          500: '#8B2635',
          600: '#6B1F2A',
          700: '#4F1720',
          800: '#350F16',
          900: '#1C080C',
          DEFAULT: '#6B1F2A',
        },
        dourado: {
          50:  '#FDF8EC',
          100: '#F9EDCA',
          200: '#F2D98A',
          300: '#E8C04A',
          400: '#C9A227',
          500: '#A8841A',
          600: '#8B6914',
          700: '#6B500E',
          800: '#4C3909',
          900: '#2E2205',
          DEFAULT: '#8B6914',
        },
        marrom: {
          900: '#2C1810',
          800: '#3D2314',
          700: '#5C3520',
          600: '#7A4A2E',
          500: '#9A6045',
          400: '#B8806A',
          300: '#CFA898',
          200: '#E2CFC8',
          100: '#F2E8E4',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['2.5rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'title':   ['1.75rem', { lineHeight: '1.25', letterSpacing: '-0.005em' }],
        'heading': ['1.25rem', { lineHeight: '1.4' }],
        'leitura': ['1.125rem', { lineHeight: '1.9', letterSpacing: '0.01em' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      maxWidth: {
        'folheto': '680px',
      },
      borderWidth: {
        '0.5': '0.5px',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease forwards',
        'slide-up': 'slideUp 0.35s ease forwards',
      },
      keyframes: {
        fadeIn:  { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
