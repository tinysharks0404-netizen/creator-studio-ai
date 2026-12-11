import { StyleSheet, View } from 'react-native';
import type { ViewProps } from 'react-native';

import { colors, radius } from '@/constants/Colors';

interface CardProps extends ViewProps {
  padding?: 'none' | 'sm' | 'md' | 'lg';
  raised?: boolean;
  accent?: boolean;
}

const paddings = {
  none: 0,
  sm: 16,
  md: 20,
  lg: 28,
} as const;

export function Card({ padding = 'md', raised = false, accent = false, style, ...rest }: CardProps) {
  return (
    <View
      {...rest}
      style={[
        styles.base,
        { padding: paddings[padding] },
        raised && styles.raised,
        accent && styles.accent,
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  raised: {
    backgroundColor: colors.surfaceRaised,
    borderColor: colors.borderStrong,
  },
  accent: {
    borderColor: colors.accentBorder,
    backgroundColor: colors.accentSoft,
  },
});
