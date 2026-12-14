import { Platform, type TextStyle, type ViewStyle } from 'react-native';

export const colors = {
  forestDeep: '#06160E',
  forest: '#081C12',
  forestMid: '#0E2F1F',
  forestLight: '#143B27',
  emerald: '#1C4A33',
  emeraldSoft: '#285B41',
  gold: '#C9A45C',
  goldLight: '#EED79E',
  goldPale: '#F5E7C8',
  goldDeep: '#94702F',
  goldMuted: 'rgba(201, 164, 92, 0.42)',
  goldFaint: 'rgba(201, 164, 92, 0.20)',
  ivory: '#F4EAD5',
  ivorySoft: '#EFE2C6',
  ivoryDeep: '#E5D3B0',
  parchment: '#F7F0DF',
  ink: '#243A2B',
  inkSoft: '#4D5F51',
  inkMuted: '#6A7869',
  white: '#FFFFFF',
  danger: '#8C3B2E',
  success: '#3C6B4C',
} as const;

export const fonts = {
  display: 'Cinzel_600SemiBold',
  displayRegular: 'Cinzel_400Regular',
  displayBold: 'Cinzel_700Bold',
  body: 'EBGaramond_400Regular',
  bodySemibold: 'EBGaramond_600SemiBold',
  bodyItalic: 'EBGaramond_400Regular_Italic',
  script: 'PinyonScript_400Regular',
} as const;

export const gradients = {
  forest: ['#0B2618', '#0E2F1F', '#071A11'] as const,
  forestDeep: ['#081C12', '#06160E'] as const,
  gold: ['#F2DCA3', '#C9A45C', '#A17B38'] as const,
  goldSoft: ['#EED79E', '#C9A45C'] as const,
  ivory: ['#F8F1E1', '#EFE2C6'] as const,
  darkGlass: ['rgba(14, 47, 31, 0.88)', 'rgba(7, 26, 17, 0.96)'] as const,
};

export const layout = {
  maxWidth: 600,
  gutter: 20,
  radius: 18,
  radiusSmall: 12,
} as const;

export const shadows = {
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: Platform.OS === 'android' ? 0.28 : 0.2,
    shadowRadius: 18,
    elevation: 5,
  } satisfies ViewStyle,
  soft: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 3,
  } satisfies ViewStyle,
};

export const textStyles: Record<string, TextStyle> = {
  eyebrow: {
    fontFamily: fonts.display,
    fontSize: 11,
    lineHeight: 17,
    letterSpacing: 2.2,
    textTransform: 'uppercase',
    color: colors.goldLight,
  },
  screenTitle: {
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 38,
    letterSpacing: 0.4,
    color: colors.goldPale,
  },
  sectionTitle: {
    fontFamily: fonts.display,
    fontSize: 20,
    lineHeight: 29,
    letterSpacing: 0.25,
    color: colors.ink,
  },
  cardTitle: {
    fontFamily: fonts.bodySemibold,
    fontSize: 21,
    lineHeight: 26,
    color: colors.ink,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 17.5,
    lineHeight: 28,
    color: colors.ink,
  },
  bodySmall: {
    fontFamily: fonts.body,
    fontSize: 15.5,
    lineHeight: 23,
    color: colors.inkSoft,
  },
  caption: {
    fontFamily: fonts.bodyItalic,
    fontSize: 13.5,
    lineHeight: 19,
    color: colors.inkMuted,
  },
  button: {
    fontFamily: fonts.display,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
};
