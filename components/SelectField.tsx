import { useId, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import type { IconName } from '@/components/Icon';
import { ModalSheet } from '@/components/ModalSheet';
import { colors, fonts, radius, spacing } from '@/constants/Colors';

export interface SelectOptionItem<T extends string> {
  value: T;
  label: string;
  icon?: IconName;
}

interface SelectFieldProps<T extends string> {
  label: string;
  value: T | undefined;
  options: readonly SelectOptionItem<T>[];
  onChange: (value: T) => void;
  placeholder?: string;
  helper?: string;
  error?: string;
  required?: boolean;
}

export function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
  placeholder = 'Select an option',
  helper,
  error,
  required = false,
}: SelectFieldProps<T>) {
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const fieldId = useId();
  const labelId = `${fieldId}-label`;
  const selected = options.find((option) => option.value === value);

  return (
    <View style={styles.wrapper}>
      <AppText variant="smallStrong" nativeID={labelId} style={styles.label}>
        {label}
        {required ? (
          <AppText variant="smallStrong" style={styles.required}>
            {' '}
            *
          </AppText>
        ) : null}
      </AppText>
      <Pressable
        onPress={() => setOpen(true)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${selected?.label ?? placeholder}`}
        accessibilityHint="Opens a list of options"
        accessibilityLabelledBy={labelId}
        style={[
          styles.field,
          focused && styles.fieldFocused,
          !!error && styles.fieldError,
        ]}
      >
        <View style={styles.fieldContent}>
          {selected?.icon ? (
            <Icon name={selected.icon} size={17} color={colors.textSecondary} />
          ) : null}
          <AppText
            variant="body"
            tone={selected ? 'primary' : 'tertiary'}
            numberOfLines={1}
            style={styles.value}
          >
            {selected?.label ?? placeholder}
          </AppText>
        </View>
        <Icon name="chevron-down" size={16} color={colors.textTertiary} />
      </Pressable>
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

      <ModalSheet
        visible={open}
        onClose={() => setOpen(false)}
        title={label}
        description="Pick one option."
      >
        <View accessibilityRole="radiogroup" style={styles.optionList}>
          {options.map((option) => {
            const active = option.value === value;
            return (
              <Pressable
                key={option.value}
                onPress={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                accessibilityRole="radio"
                accessibilityState={{ checked: active }}
                aria-checked={active}
                accessibilityLabel={option.label}
                style={({ pressed }) => [
                  styles.option,
                  active && styles.optionActive,
                  pressed && styles.optionPressed,
                ]}
              >
                {option.icon ? (
                  <Icon
                    name={option.icon}
                    size={18}
                    color={active ? colors.accent : colors.textSecondary}
                  />
                ) : null}
                <AppText variant="body" style={styles.optionLabel}>
                  {option.label}
                </AppText>
                {active ? <Icon name="checkmark" size={18} color={colors.accent} /> : null}
              </Pressable>
            );
          })}
        </View>
      </ModalSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  label: {
    color: colors.text,
  },
  required: {
    color: colors.accentText,
  },
  field: {
    minHeight: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceRaised,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  fieldFocused: {
    borderColor: colors.accent,
    backgroundColor: colors.surfaceHover,
  },
  fieldError: {
    borderColor: 'rgba(248, 113, 113, 0.7)',
  },
  fieldContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
    minWidth: 0,
  },
  value: {
    flex: 1,
    fontFamily: fonts.bodyMedium,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  optionList: {
    gap: spacing.xs,
  },
  option: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceRaised,
  },
  optionActive: {
    borderColor: colors.accent,
    backgroundColor: colors.accentSoft,
  },
  optionPressed: {
    backgroundColor: colors.surfaceHover,
  },
  optionLabel: {
    flex: 1,
  },
});
