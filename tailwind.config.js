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
            DEFAULT: '#0A224E', // Corporate Navy Blue (Primary)
            dark: '#061533',    // Deep Executive Navy
            light: '#173B7A',   // Elevated Navy
            surface: '#F4F7FB', // Soft Navy-Tinted Surface
          },
          charcoal: {
            DEFAULT: '#1E293B', // Slate 800 Body Text
            muted: '#475569',   // Slate 600 Secondary Text
            light: '#64748B',   // Slate 500 Muted Text
          },
          orange: {
            DEFAULT: '#E84A27',       // Corporate Orange-Red (Primary Accent)
            gradientStart: '#FF5722', // Vibrant Orange-Red
            gradientEnd: '#D8232A',   // Deep Crimson-Red
            hover: '#C83516',         // Hover Accent
          },
          surface: {
            DEFAULT: '#FFFFFF',
            muted: '#F8FAFC',
            subtle: '#F1F5F9',
            border: '#E2E8F0',
          },
          accent: {
            blue: '#173B7A',
            emerald: '#0F766E',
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
        'brand-gradient': 'linear-gradient(135deg, #FF5722 0%, #D8232A 100%)',
        'brand-gradient-hover': 'linear-gradient(135deg, #F4511E 0%, #B71C1C 100%)',
        'navy-gradient': 'linear-gradient(180deg, rgba(10,34,78,0.92) 0%, rgba(6,21,51,0.98) 100%)',
        'hero-overlay': 'linear-gradient(90deg, rgba(6,21,51,0.90) 0%, rgba(10,34,78,0.68) 52%, rgba(6,21,51,0.28) 100%)',
        'card-gradient': 'linear-gradient(180deg, #FFFFFF 0%, #F4F7FB 100%)',
      },
      boxShadow: {
        'card-subtle': '0 4px 20px -2px rgba(10, 34, 78, 0.06)',
        'card-hover': '0 16px 32px -4px rgba(10, 34, 78, 0.12)',
        'dropdown': '0 12px 30px rgba(10, 34, 78, 0.14)',
        'cta': '0 8px 20px -4px rgba(232, 74, 39, 0.32)',
      },
      borderRadius: {
        'xl': '0.875rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}
