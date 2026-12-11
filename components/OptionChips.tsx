import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import type { IconName } from '@/components/Icon';
import { colors, radius, spacing } from '@/constants/Colors';

export interface ChipOption<T extends string> {
  value: T;
  label: string;
  icon?: IconName;
}

interface OptionChipsProps<T extends string> {
  label: string;
  value: T | undefined;
  options: readonly ChipOption<T>[];
  onChange: (value: T) => void;
  error?: string;
  helper?: string;
  required?: boolean;
}

export function OptionChips<T extends string>({
  label,
  value,
  options,
  onChange,
  error,
  helper,
  required = false,
}: OptionChipsProps<T>) {
  return (
    <View style={styles.wrapper}>
      <AppText variant="smallStrong">
        {label}
        {required ? (
          <AppText variant="smallStrong" style={styles.required}>
            {' '}
            *
          </AppText>
        ) : null}
      </AppText>
      <View accessibilityRole="radiogroup" accessibilityLabel={label} style={styles.chips}>
        {options.map((option) => {
          const active = option.value === value;
          return (
            <Pressable
              key={option.value}
              onPress={() => onChange(option.value)}
              accessibilityRole="radio"
              accessibilityState={{ checked: active }}
              aria-checked={active}
              accessibilityLabel={option.label}
              style={({ pressed }) => [
                styles.chip,
                active && styles.chipActive,
                pressed && styles.chipPressed,
              ]}
            >
              {option.icon ? (
                <Icon
                  name={option.icon}
                  size={16}
                  color={active ? colors.accent : colors.textSecondary}
                />
              ) : null}
              <AppText
                variant="smallStrong"
                tone={active ? 'primary' : 'secondary'}
                numberOfLines={1}
              >
                {option.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
      {error ? (
        <View style={styles.errorRow} aria-live="polite">
          <Icon name="alert-circle-outline" size={14} color={colors.danger} />
          <AppText variant="small" tone="danger">
            {error}
          </AppText>
        </View>
      ) : helper ? (
        <AppText variant="small" tone="tertiary">
          {helper}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  required: {
    color: colors.accentText,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    minHeight: 44,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceRaised,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  chipActive: {
    borderColor: colors.accent,
    backgroundColor: colors.accentSoft,
  },
  chipPressed: {
    backgroundColor: colors.surfaceHover,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});
