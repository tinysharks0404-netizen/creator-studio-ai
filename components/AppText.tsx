import { Text } from 'react-native';
import type { TextProps } from 'react-native';

import { colors, typeScale } from '@/constants/Colors';
import type { TextVariant } from '@/constants/Colors';

export type TextTone =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger'
  | 'onAccent';

const toneColors: Record<TextTone, string> = {
  primary: colors.text,
  secondary: colors.textSecondary,
  tertiary: colors.textTertiary,
  accent: colors.accentText,
  success: colors.success,
  warning: colors.warning,
  danger: colors.danger,
  onAccent: colors.onAccent,
};

interface AppTextProps extends TextProps {
  variant?: TextVariant;
  tone?: TextTone;
}

export function AppText({ variant = 'body', tone = 'primary', style, ...rest }: AppTextProps) {
  return <Text {...rest} style={[typeScale[variant], { color: toneColors[tone] }, style]} />;
}
