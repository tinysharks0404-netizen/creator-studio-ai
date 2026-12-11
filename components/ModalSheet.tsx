import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { colors, radius, shadows, spacing } from '@/constants/Colors';
import { useBreakpoint } from '@/hooks/useBreakpoint';

interface ModalSheetProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  maxWidth?: number;
}

export function ModalSheet({
  visible,
  onClose,
  title,
  description,
  children,
  footer,
  maxWidth = 460,
}: ModalSheetProps) {
  const { isPhone } = useBreakpoint();
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
      accessibilityViewIsModal
    >
      <View style={[styles.root, isPhone ? styles.rootPhone : styles.rootDesktop]}>
        <Pressable
          accessible={false}
          onPress={onClose}
          style={StyleSheet.absoluteFill}
          testID="modal-backdrop"
        />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={[styles.sheetWrap, isPhone && styles.sheetWrapPhone]}
        >
          <View
            style={[
              styles.sheet,
              isPhone ? styles.sheetPhone : styles.sheetDesktop,
              { maxWidth, paddingBottom: isPhone ? Math.max(insets.bottom, 16) : 24 },
            ]}
            accessibilityRole="none"
          >
            <View style={styles.header}>
              <View style={styles.headerText}>
                <AppText variant="h3">{title}</AppText>
                {description ? (
                  <AppText variant="small" tone="secondary" style={styles.description}>
                    {description}
                  </AppText>
                ) : null}
              </View>
              <Pressable
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel="Close dialog"
                hitSlop={6}
                style={styles.close}
              >
                <Icon name="close" size={20} color={colors.textSecondary} />
              </Pressable>
            </View>
            <ScrollView
              style={styles.body}
              contentContainerStyle={styles.bodyContent}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              {children}
            </ScrollView>
            {footer ? <View style={styles.footer}>{footer}</View> : null}
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.overlay,
  },
  rootPhone: {
    justifyContent: 'flex-end',
  },
  rootDesktop: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xxl,
  },
  sheetWrap: {
    width: '100%',
  },
  sheetWrapPhone: {
    justifyContent: 'flex-end',
  },
  sheet: {
    width: '100%',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    paddingHorizontal: spacing.xxl,
    paddingTop: spacing.xxl,
    ...shadows.floating,
  },
  sheetPhone: {
    alignSelf: 'center',
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderBottomWidth: 0,
    paddingHorizontal: spacing.xl,
  },
  sheetDesktop: {
    alignSelf: 'center',
    borderRadius: radius.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.lg,
  },
  headerText: {
    flex: 1,
    gap: spacing.xs,
  },
  description: {
    maxWidth: 360,
  },
  close: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -6,
    marginRight: -6,
  },
  body: {
    marginTop: spacing.xl,
  },
  bodyContent: {
    gap: spacing.lg,
    paddingBottom: spacing.xs,
  },
  footer: {
    marginTop: spacing.xl,
    gap: spacing.md,
  },
});
