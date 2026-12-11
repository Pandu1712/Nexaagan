// NEXAAGEN International B2B Corporate Design System Tokens
// Palette: Premium Navy Blue (#0A224E), Pure White (#FFFFFF), Orange-Red Accent (#E84A27)

export const COLORS = {
  navy: {
    primary: '#0A224E',
    dark: '#061533',
    light: '#173B7A',
    surface: '#F4F7FB',
  },
  accent: {
    orangeRed: '#E84A27',
    gradientStart: '#FF5722',
    gradientEnd: '#D8232A',
    hover: '#C83516',
  },
  neutral: {
    white: '#FFFFFF',
    surfaceMuted: '#F8FAFC',
    border: '#E2E8F0',
    textPrimary: '#1E293B',
    textSecondary: '#475569',
    textMuted: '#64748B',
  },
};

export const TYPOGRAPHY = {
  eyebrow: 'text-[11px] font-bold uppercase tracking-widest',
  h1: 'text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold tracking-tight leading-[1.12]',
  h2: 'text-2xl sm:text-3xl lg:text-4xl font-heading font-bold tracking-tight leading-tight',
  h3: 'text-lg sm:text-xl font-heading font-bold leading-snug',
  lead: 'text-sm sm:text-base lg:text-lg leading-relaxed font-normal',
  body: 'text-xs sm:text-sm leading-relaxed font-normal',
};

export const SPACING = {
  container: 'w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12',
  section: 'w-full py-10 sm:py-14 lg:py-16',
  sectionCompact: 'w-full py-6 sm:py-10',
  gridGap: 'gap-5 sm:gap-6 lg:gap-8',
};

export const SURFACES = {
  card: 'bg-white rounded-2xl border border-slate-200/80 shadow-card-subtle hover:shadow-card-hover transition-all duration-300',
  cardSoft: 'bg-[#F4F7FB] rounded-2xl border border-[#0A224E]/10 shadow-card-subtle hover:shadow-card-hover transition-all duration-300',
  cardDark: 'bg-[#0A224E] text-white rounded-3xl shadow-card-hover',
};

export const BUTTONS = {
  primary: 'btn-gradient',
  navy: 'btn-navy',
  outline: 'btn-outline',
  white: 'btn-white',
};

export default {
  COLORS,
  TYPOGRAPHY,
  SPACING,
  SURFACES,
  BUTTONS,
};
