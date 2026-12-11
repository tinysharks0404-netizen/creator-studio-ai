/**
 * Single source of truth for colour, type, spacing, radius and elevation.
 * Every screen and component reads from here — no one-off values.
 */

export const colors = {
  bg: '#0B0B14',
  surface: '#141424',
  surfaceRaised: '#18182B',
  surfaceHover: '#1D1D32',
  border: 'rgba(255, 255, 255, 0.08)',
  borderStrong: 'rgba(255, 255, 255, 0.16)',
  text: '#FFFFFF',
  textSecondary: '#A1A1AA',
  textTertiary: '#8A8A99',
  accent: '#8B5CF6',
  /** Slightly deeper violet used behind white button labels to clear 4.5:1. */
  accentDeep: '#7C3AED',
  /** Lighter violet for accent-coloured text on dark surfaces (6:1 or better). */
  accentText: '#A78BFA',
  accentPressed: '#6D28D9',
  accentAlt: '#6366F1',
  accentSoft: 'rgba(139, 92, 246, 0.12)',
  accentBorder: 'rgba(139, 92, 246, 0.38)',
  onAccent: '#FFFFFF',
  success: '#34D399',
  successSoft: 'rgba(52, 211, 153, 0.12)',
  warning: '#FBBF24',
  warningSoft: 'rgba(251, 191, 36, 0.12)',
  danger: '#F87171',
  dangerSoft: 'rgba(248, 113, 113, 0.12)',
  overlay: 'rgba(5, 5, 12, 0.78)',
  grid: 'rgba(255, 255, 255, 0.045)',
} as const;

export const fonts = {
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemibold: 'Inter_600SemiBold',
  displayMedium: 'SpaceGrotesk_500Medium',
  display: 'SpaceGrotesk_600SemiBold',
  displayBold: 'SpaceGrotesk_700Bold',
} as const;

export const typeScale = {
  display: {
    fontFamily: fonts.display,
    fontSize: 56,
    lineHeight: 60,
    letterSpacing: -1.8,
  },
  h1: {
    fontFamily: fonts.display,
    fontSize: 38,
    lineHeight: 44,
    letterSpacing: -1,
  },
  h2: {
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 36,
    letterSpacing: -0.6,
  },
  h3: {
    fontFamily: fonts.display,
    fontSize: 21,
    lineHeight: 28,
    letterSpacing: -0.3,
  },
  h4: {
    fontFamily: fonts.displayMedium,
    fontSize: 17,
    lineHeight: 24,
    letterSpacing: -0.1,
  },
  bodyLg: {
    fontFamily: fonts.body,
    fontSize: 17,
    lineHeight: 28,
    letterSpacing: 0,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 24,
    letterSpacing: 0,
  },
  bodyStrong: {
    fontFamily: fonts.bodySemibold,
    fontSize: 15,
    lineHeight: 24,
    letterSpacing: 0,
  },
  small: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 20,
    letterSpacing: 0,
  },
  smallStrong: {
    fontFamily: fonts.bodySemibold,
    fontSize: 13,
    lineHeight: 20,
    letterSpacing: 0,
  },
  micro: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11.5,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  eyebrow: {
    fontFamily: fonts.bodySemibold,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
  },
  button: {
    fontFamily: fonts.bodySemibold,
    fontSize: 15,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  buttonSmall: {
    fontFamily: fonts.bodySemibold,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0.1,
  },
} as const;

export type TextVariant = keyof typeof typeScale;

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
  giant: 48,
  mega: 64,
  ultra: 80,
  colossal: 112,
} as const;

export const radius = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
} as const;

export const layout = {
  maxWidth: 1200,
  sidebarWidth: 264,
  contentMaxWidth: 1120,
  headerHeight: 64,
  bottomNavHeight: 64,
  gutterPhone: 20,
  gutterTablet: 32,
  gutterDesktop: 48,
} as const;

export const breakpoints = {
  tablet: 768,
  desktop: 1024,
} as const;

export const shadows = {
  card: {
    shadowColor: '#000000',
    shadowOpacity: 0.35,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 8,
  },
  floating: {
    shadowColor: '#000000',
    shadowOpacity: 0.5,
    shadowRadius: 40,
    shadowOffset: { width: 0, height: 24 },
    elevation: 16,
  },
} as const;
