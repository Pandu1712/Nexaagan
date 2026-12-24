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
            DEFAULT: '#3B0764', // Royal Purple (Primary)
            dark: '#240046',    // Deep Royal Purple
            light: '#5B1A9A',   // Elevated Purple
            surface: '#F7F2FA', // Soft Purple-Tinted Surface
          },
          charcoal: {
            DEFAULT: '#1E293B', // Slate 800 Body Text
            muted: '#475569',   // Slate 600 Secondary Text
            light: '#64748B',   // Slate 500 Muted Text
          },
          orange: {
            DEFAULT: '#A8771F',       // Antique Gold (Primary Accent, AA-readable on white)
            light: '#F5E7C6',         // Champagne Tint
            gradientStart: '#E5C158', // Bright Gold
            gradientEnd: '#C59B27',   // Deep Gold
            hover: '#8A6118',         // Hover Accent
          },
          surface: {
            DEFAULT: '#FFFFFF',
            muted: '#F8FAFC',
            subtle: '#F1F5F9',
            border: '#E2E8F0',
          },
          accent: {
            blue: '#5B1A9A',
            emerald: '#0F766E',
          },
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        heading: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        serif: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        brandLogo: ['"Quicksand"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #E5C158 0%, #C59B27 100%)',
        'brand-gradient-hover': 'linear-gradient(135deg, #D9B24A 0%, #A8771F 100%)',
        'navy-gradient': 'linear-gradient(180deg, rgba(59,7,100,0.92) 0%, rgba(36,0,70,0.98) 100%)',
        'hero-overlay': 'linear-gradient(90deg, rgba(26,0,51,0.90) 0%, rgba(59,7,100,0.68) 52%, rgba(26,0,51,0.28) 100%)',
        'card-gradient': 'linear-gradient(180deg, #FFFFFF 0%, #F7F2FA 100%)',
      },
      boxShadow: {
        'card-subtle': '0 4px 20px -2px rgba(59, 7, 100, 0.06)',
        'card-hover': '0 16px 32px -4px rgba(59, 7, 100, 0.12)',
        'dropdown': '0 12px 30px rgba(59, 7, 100, 0.14)',
        'cta': '0 8px 20px -4px rgba(197, 155, 39, 0.40)',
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
