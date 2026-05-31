/**
 * AIVITA Design System
 * Complete token system for premium healthcare app
 */

export const SPACING = {
  // 8pt base system
  xs: '4px',    // 0.25rem
  sm: '8px',    // 0.5rem
  md: '12px',   // 0.75rem
  lg: '16px',   // 1rem
  xl: '24px',   // 1.5rem
  xl2: '32px',  // 2rem
  xl3: '40px',  // 2.5rem
  xl4: '48px',  // 3rem
} as const;

export const CONTAINER = {
  maxWidth: '1280px',     // Comfortable for most screens
  maxWidthMd: '1024px',   // Medium screens
  maxWidthSm: '768px',    // Tablets
  gutter: {
    desktop: '40px',      // 40px each side on desktop
    tablet: '24px',       // 24px each side on tablet
    mobile: '16px',       // 16px each side on mobile
  },
} as const;

export const TYPOGRAPHY = {
  // Font families
  fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  fontFamilyMono: "'Menlo', 'Monaco', 'Courier New', monospace",

  // Type scale (responsive)
  display: {
    // Hero/page titles — 40px→36px→32px
    size: { desktop: '40px', tablet: '36px', mobile: '32px' },
    weight: 600,
    lineHeight: 1.2,
    letterSpacing: '-0.02em',
  },
  h1: {
    // Section title — 32px→28px→24px
    size: { desktop: '32px', tablet: '28px', mobile: '24px' },
    weight: 600,
    lineHeight: 1.25,
  },
  h2: {
    // Card title — 24px→22px→20px
    size: { desktop: '24px', tablet: '22px', mobile: '20px' },
    weight: 600,
    lineHeight: 1.3,
  },
  h3: {
    // Subsection — 20px→18px→16px
    size: { desktop: '20px', tablet: '18px', mobile: '16px' },
    weight: 600,
    lineHeight: 1.4,
  },
  h4: {
    // Module title — 18px→16px
    size: { desktop: '18px', tablet: '16px', mobile: '16px' },
    weight: 600,
    lineHeight: 1.4,
  },
  body: {
    // Body text — 16px→15px
    size: { desktop: '16px', tablet: '15px', mobile: '15px' },
    weight: 400,
    lineHeight: 1.6,
  },
  bodySm: {
    // Secondary text — 14px
    size: '14px',
    weight: 400,
    lineHeight: 1.5,
  },
  label: {
    // Labels, captions — 12px (min 12px, never smaller for elderly)
    size: '12px',
    weight: 500,
    lineHeight: 1.4,
    letterSpacing: '0.5px',
  },
} as const;

export const SHADOWS = {
  none: 'none',
  sm: '0 1px 2px rgba(26, 74, 138, 0.04)',
  md: '0 2px 8px rgba(26, 74, 138, 0.06)',
  lg: '0 4px 16px rgba(26, 74, 138, 0.08)',
  xl: '0 8px 32px rgba(26, 74, 138, 0.1)',
  xl2: '0 12px 48px rgba(26, 74, 138, 0.12)',
  // Interactive
  hover: '0 4px 16px rgba(26, 74, 138, 0.12)',
  active: '0 2px 8px rgba(26, 74, 138, 0.08)',
} as const;

export const RADIUS = {
  none: '0px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  full: '9999px',
} as const;

export const COLORS = {
  // Brand
  primary: '#1A4A8A',      // Deep blue
  primaryLight: '#EBF1FA',
  primaryDark: '#0F2E4F',

  // Semantic
  success: '#0F6E56',
  successLight: '#E8F5F1',
  warning: '#BA7517',
  warningLight: '#FEF3DC',
  danger: '#A32D2D',
  dangerLight: '#FAEAEA',

  // Neutral
  bg: '#FAFAF8',
  surface: '#FFFFFF',
  surfaceAlt: '#F5F4F0',
  border: '#E8E6E0',
  borderLight: '#F0EEE8',

  // Text
  textPrimary: '#1C1C1A',
  textSecondary: '#6B6963',
  textMuted: '#9B9790',
  textLight: '#C8C6C0',
} as const;

export const BREAKPOINTS = {
  xs: '320px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  xl2: '1536px',
} as const;

export const TRANSITIONS = {
  fast: '150ms ease-out',
  base: '200ms ease-out',
  slow: '300ms ease-out',
  slowest: '400ms ease-out',
} as const;

export const Z_INDEX = {
  hide: -1,
  base: 0,
  dropdown: 40,
  sticky: 20,
  fixed: 30,
  modal: 50,
  tooltip: 60,
  notification: 70,
  popover: 45,
} as const;

// Button sizes — consistent across app
export const BUTTON_SIZES = {
  xs: {
    height: '32px',
    padding: '0 12px',
    fontSize: '12px',
    fontWeight: 600,
  },
  sm: {
    height: '40px',
    padding: '0 16px',
    fontSize: '13px',
    fontWeight: 600,
  },
  md: {
    height: '48px',
    padding: '0 20px',
    fontSize: '15px',
    fontWeight: 600,
  },
  lg: {
    height: '56px',
    padding: '0 24px',
    fontSize: '16px',
    fontWeight: 600,
  },
  xl: {
    height: '64px',
    padding: '0 32px',
    fontSize: '18px',
    fontWeight: 600,
  },
} as const;

// Section spacing — use consistently
export const SECTION_SPACING = {
  // Gap between major sections
  gap: SPACING.xl3,        // 40px
  gapMobile: SPACING.xl,   // 24px
  
  // Top padding for sections
  paddingTop: SPACING.xl2, // 32px
  paddingTopMobile: SPACING.xl, // 24px
  
  // Bottom padding for sections
  paddingBottom: SPACING.xl2,
  paddingBottomMobile: SPACING.xl,
} as const;

// Card spacing
export const CARD_SPACING = {
  padding: SPACING.xl,     // 24px
  paddingMobile: SPACING.lg, // 16px
  gap: SPACING.lg,         // 16px between items
  gapMobile: SPACING.md,   // 12px
} as const;
