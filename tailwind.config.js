/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette (from Landing Page.docx)
        green: {
          DEFAULT: '#89AA48', // primary
          light: '#A9C46E',
          deep: '#5F7A2C',
        },
        charcoal: {
          DEFAULT: '#272622', // secondary
          900: '#1B1A17',
          800: '#272622',
          700: '#34332E',
          600: '#4A4842',
        },
        // Warm neutrals for the premium editorial look
        ivory: {
          DEFAULT: '#F4EFE7',
          50: '#FBF8F3',
          100: '#F4EFE7',
          200: '#E9E1D4',
          300: '#D8CDBB',
        },
        stone: {
          DEFAULT: '#8C867A',
          light: '#B5AE9F',
        },
      },
      fontFamily: {
        display: ['Chloe', 'Georgia', 'serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        eyebrow: '0.32em',
      },
      maxWidth: {
        site: '88rem',
      },
      transitionTimingFunction: {
        lux: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
