/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: {
            DEFAULT: '#3B0764', // Royal Deep Purple (Logo Primary)
            dark: '#240046',
            light: '#581C87',
            surface: '#F5EEF8',
          },
          charcoal: {
            DEFAULT: '#2E1047',
            muted: '#4C2A69',
            light: '#6D4C8A',
          },
          orange: {
            DEFAULT: '#D4AF37', // Metallic Gold (Logo Secondary)
            gradientStart: '#E5C158',
            gradientEnd: '#C59B27',
            hover: '#B8860B',
          },
          accent: {
            blue: '#581C87',
            emerald: '#D4AF37',
          },
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        heading: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        serif: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #E5C158 0%, #C59B27 100%)',
        'brand-gradient-hover': 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
        'navy-gradient': 'linear-gradient(180deg, rgba(59,7,100,0.88) 0%, rgba(36,0,70,0.96) 100%)',
        'hero-overlay': 'linear-gradient(90deg, rgba(36,0,70,0.90) 0%, rgba(59,7,100,0.65) 50%, rgba(36,0,70,0.35) 100%)',
        'card-gradient': 'linear-gradient(180deg, #FDF8EC 0%, #F5EEF8 100%)',
      },
      boxShadow: {
        'card-subtle': '0 4px 20px -2px rgba(59, 7, 100, 0.07)',
        'card-hover': '0 16px 32px -4px rgba(59, 7, 100, 0.15)',
        'dropdown': '0 12px 30px rgba(59, 7, 100, 0.14)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
    },
  },
  plugins: [],
}

