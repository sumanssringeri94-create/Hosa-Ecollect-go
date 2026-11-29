/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#084098',
          navy: '#0D2B52',
          amber: '#FBA81C',
          amberDepth: '#D98900',
          cream: '#FFF9EF',
          border: '#E7E0D4',
          slate: '#475467',
          darkSlate: '#344054',
          muted: '#667085',
        },
        primary: {
          50: '#F0F5FD',
          100: '#E0EBFA',
          200: '#C2D7F6',
          300: '#94BCF0',
          400: '#5F9CE8',
          500: '#387DDD',
          600: '#2260C5',
          700: '#1A4CA3',
          800: '#084098', // Reference Primary Blue
          900: '#0D2B52', // Reference Deep Navy
          950: '#071A33',
        },
        amber: {
          50: '#FFFBF0',
          100: '#FFF5DC',
          200: '#FEE7B3',
          300: '#FDD480',
          400: '#FCBE48',
          500: '#FBA81C', // Reference Primary Amber
          600: '#D98900', // Reference Amber Depth / Shadow
          700: '#B56E00',
          800: '#8E5400',
          900: '#674300',
        },
        cream: {
          50: '#FFFCF7',
          100: '#FFF9EF', // Reference Warm Cream Canvas
          200: '#F9F1E2',
          300: '#EFE6D4',
          400: '#E7E0D4', // Reference Warm Border
          500: '#D4CCBE',
          600: '#BCB3A4',
          700: '#9E9485',
          800: '#7E7567',
          900: '#5F574B',
        },
        // Forest mapped to Deep Royal & Navy
        forest: {
          50: '#F0F5FD',
          100: '#E0EBFA',
          200: '#C2D7F6',
          300: '#94BCF0',
          400: '#5F9CE8',
          500: '#387DDD',
          600: '#2260C5',
          700: '#1A4CA3',
          800: '#084098',
          900: '#0D2B52',
          950: '#071A33',
        },
        // Terracotta mapped to Golden Amber & Amber Depth
        terracotta: {
          50: '#FFFBF0',
          100: '#FFF5DC',
          200: '#FEE7B3',
          300: '#FDD480',
          400: '#FCBE48',
          500: '#FBA81C',
          600: '#D98900',
          700: '#B56E00',
          800: '#8E5400',
          900: '#674300',
        },
        // Sand mapped to Warm Cream & Cream Borders
        sand: {
          50: '#FFFDF9',
          100: '#FFF9EF',
          200: '#F7F1E5',
          300: '#E7E0D4',
          400: '#D5CDBF',
          500: '#B8AF9F',
          600: '#968D7D',
          700: '#766D5E',
          800: '#564E40',
          900: '#3A3328',
        },
        // Earth mapped to Charcoal Slates & Deep Ink
        earth: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#667085',
          600: '#475467',
          700: '#344054',
          800: '#1E293B',
          900: '#0D2B52',
          950: '#071A33',
        },
        olive: {
          50: '#F4F7F2',
          100: '#E6EEE2',
          200: '#CFDEC8',
          300: '#B2C9A7',
          400: '#91B084',
          500: '#729564',
          600: '#59774D',
          700: '#465D3C',
          800: '#384A31',
          900: '#2E3D29',
        },
        pastel: {
          blue: '#EDF6FF',
          blueBorder: '#D9EAF8',
          amber: '#FFF6E6',
          amberBorder: '#F6DFC0',
          sage: '#F1F5EA',
          sageBorder: '#DDE7CF',
          lavender: '#F5F0FF',
          lavenderBorder: '#E0D5F5',
        },
      },
      fontFamily: {
        sans: ['"Open Sans"', '"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        handwritten: ['"Handlee"', '"Caveat"', 'cursive'],
        display: ['"Open Sans"', 'sans-serif'],
      },
      boxShadow: {
        'btn-3d': '0 6px 0 #D98900',
        'btn-3d-sm': '0 4px 0 #D98900',
        'btn-3d-active': '0 2px 0 #D98900',
        soft: '0 5px 24px rgba(13, 43, 82, 0.06)',
        card: '0 5px 24px rgba(13, 43, 82, 0.06)',
        elevated: '0 12px 32px rgba(13, 43, 82, 0.12)',
        'hero-badge': '0 16px 38px rgba(13, 43, 82, 0.15)',
        floating: '0 10px 30px rgba(13, 43, 82, 0.1)',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem', // 20px
        '3xl': '1.75rem', // 28px
        '4xl': '2.25rem', // 36px
        '5xl': '2.625rem', // 42px
        full: '9999px',
      },
    },
  },
  plugins: [],
};
