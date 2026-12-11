import { Link } from 'expo-router';
import type { Href } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import type { IconName } from '@/components/Icon';
import { colors, radius, typeScale } from '@/constants/Colors';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface PrimaryButtonProps {
  label: string;
  onPress?: () => void;
  href?: Href;
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  iconRight?: IconName;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

const sizes: Record<Size, { height: number; padding: number; gap: number }> = {
  sm: { height: 44, padding: 16, gap: 6 },
  md: { height: 50, padding: 20, gap: 8 },
  lg: { height: 56, padding: 24, gap: 10 },
};

export function PrimaryButton({
  label,
  onPress,
  href,
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  disabled = false,
  loading = false,
  fullWidth = false,
  accessibilityHint,
  style,
  testID,
}: PrimaryButtonProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const isInactive = disabled || loading;
  const sizeStyle = sizes[size];

  const shellStyle = [
    styles.base,
    {
      minHeight: sizeStyle.height,
      paddingHorizontal: sizeStyle.padding,
      gap: sizeStyle.gap,
    },
    variant === 'primary' && styles.primary,
    variant === 'primary' && hovered && !isInactive && styles.primaryHovered,
    variant === 'secondary' && styles.secondary,
    variant === 'secondary' && hovered && !isInactive && styles.secondaryHovered,
    variant === 'ghost' && styles.ghost,
    variant === 'ghost' && hovered && !isInactive && styles.ghostHovered,
    variant === 'danger' && styles.danger,
    isInactive && styles.inactive,
    focused && !isInactive && styles.focused,
    fullWidth && styles.fullWidth,
    style,
  ];

  const labelColor =
    variant === 'primary' ? colors.onAccent : isInactive ? colors.textTertiary : colors.text;

  const content = (
    <>
      {loading ? (
        <ActivityIndicator size="small" color={labelColor} />
      ) : icon ? (
        <Icon name={icon} size={size === 'sm' ? 16 : 18} color={labelColor} />
      ) : null}
      <AppText
        style={[
          size === 'sm' ? typeScale.buttonSmall : typeScale.button,
          { color: labelColor },
        ]}
        numberOfLines={1}
      >
        {label}
      </AppText>
      {!loading && iconRight ? (
        <Icon name={iconRight} size={size === 'sm' ? 15 : 17} color={labelColor} />
      ) : null}
    </>
  );

  const pressable = (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={isInactive}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: isInactive, busy: loading }}
      style={StyleSheet.flatten(shellStyle)}
    >
      {content}
    </Pressable>
  );

  if (href && !isInactive) {
    return (
      <Link href={href} asChild>
        {pressable}
      </Link>
    );
  }

  return pressable;
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: 'transparent',
    alignSelf: 'flex-start',
  },
  primary: {
    backgroundColor: colors.accentDeep,
  },
  primaryHovered: {
    backgroundColor: colors.accentPressed,
  },
  secondary: {
    backgroundColor: colors.surfaceRaised,
    borderColor: colors.borderStrong,
  },
  secondaryHovered: {
    backgroundColor: colors.surfaceHover,
    borderColor: colors.accentBorder,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  ghostHovered: {
    backgroundColor: colors.accentSoft,
  },
  danger: {
    backgroundColor: colors.dangerSoft,
    borderColor: 'rgba(248, 113, 113, 0.4)',
  },
  inactive: {
    backgroundColor: colors.surfaceRaised,
    borderColor: colors.border,
  },
  focused: {
    borderColor: colors.accent,
  },
  fullWidth: {
    width: '100%',
    alignSelf: 'stretch',
  },
});
