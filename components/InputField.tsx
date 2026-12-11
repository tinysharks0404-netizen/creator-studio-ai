import { useId, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import type { TextInputProps } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { colors, radius, spacing, typeScale } from '@/constants/Colors';

interface InputFieldProps extends TextInputProps {
  label: string;
  helper?: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
}

export function InputField({
  label,
  helper,
  error,
  required = false,
  optional = false,
  multiline = false,
  value,
  onChangeText,
  maxLength,
  style,
  ...rest
}: InputFieldProps) {
  const [focused, setFocused] = useState(false);
  const inputId = useId();
  const labelId = `${inputId}-label`;
  const messageId = `${inputId}-message`;
  const showCounter = typeof maxLength === 'number' && typeof value === 'string';

  return (
    <View style={styles.wrapper}>
      <View style={styles.labelRow}>
        <AppText variant="smallStrong" nativeID={labelId} style={styles.label}>
          {label}
          {required ? (
            <AppText variant="smallStrong" style={styles.required}>
              {' '}
              *
            </AppText>
          ) : null}
        </AppText>
        {optional ? (
          <AppText variant="micro" tone="tertiary">
            Optional
          </AppText>
        ) : null}
      </View>
      <TextInput
        {...rest}
        value={value}
        onChangeText={onChangeText}
        multiline={multiline}
        maxLength={maxLength}
        accessibilityLabel={label}
        accessibilityLabelledBy={labelId}
        aria-describedby={messageId}
        placeholderTextColor={colors.textTertiary}
        selectionColor={colors.accent}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[
          styles.input,
          multiline && styles.multiline,
          focused && styles.inputFocused,
          !!error && styles.inputError,
          style,
        ]}
      />
      <View style={styles.footer}>
        {error ? (
          <View style={styles.errorRow} nativeID={messageId} aria-live="polite">
            <Icon name="alert-circle-outline" size={14} color={colors.danger} />
            <AppText variant="small" tone="danger">
              {error}
            </AppText>
          </View>
        ) : helper ? (
          <AppText variant="small" tone="tertiary" nativeID={messageId} style={styles.helper}>
            {helper}
          </AppText>
        ) : (
          <View nativeID={messageId} />
        )}
        {showCounter ? (
          <AppText variant="micro" tone="tertiary">
            {value.length}/{maxLength}
          </AppText>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  label: {
    color: colors.text,
  },
  required: {
    color: colors.accentText,
  },
  input: {
    minHeight: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceRaised,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: colors.text,
    ...typeScale.body,
    width: '100%',
  },
  multiline: {
    minHeight: 120,
    textAlignVertical: 'top',
    paddingTop: 14,
  },
  inputFocused: {
    borderColor: colors.accent,
    backgroundColor: colors.surfaceHover,
  },
  inputError: {
    borderColor: 'rgba(248, 113, 113, 0.7)',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  helper: {
    flex: 1,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
});
