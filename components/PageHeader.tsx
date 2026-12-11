import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { colors, spacing } from '@/constants/Colors';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  /** Optional icon tile shown before the title on tool pages. */
  icon?: ReactNode;
}

export function PageHeader({ eyebrow, title, description, actions, icon }: PageHeaderProps) {
  return (
    <View style={styles.wrapper}>
      <View style={[styles.row, !!actions && styles.rowWithActions]}>
        <View style={styles.leading}>
          {icon}
          <View style={styles.copy}>
            {eyebrow ? (
              <AppText variant="eyebrow" tone="accent">
                {eyebrow}
              </AppText>
            ) : null}
            <AppText variant="h1" style={styles.title} accessibilityRole="header">
              {title}
            </AppText>
            {description ? (
              <AppText variant="body" tone="secondary" style={styles.description}>
                {description}
              </AppText>
            ) : null}
          </View>
        </View>
        {actions ? <View style={styles.actions}>{actions}</View> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.xxxl,
  },
  row: {
    gap: spacing.xl,
  },
  rowWithActions: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  leading: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.lg,
    flex: 1,
    minWidth: 240,
  },
  copy: {
    gap: spacing.xs,
    flex: 1,
  },
  title: {
    letterSpacing: -0.8,
  },
  description: {
    maxWidth: 620,
    marginTop: spacing.xs,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingBottom: spacing.xs,
  },
});
