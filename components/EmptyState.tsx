import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import type { IconName } from '@/components/Icon';
import { colors, radius, spacing } from '@/constants/Colors';

interface EmptyStateProps {
  icon: IconName;
  title: string;
  description: string;
  action?: React.ReactNode;
  compact?: boolean;
}

export function EmptyState({ icon, title, description, action, compact = false }: EmptyStateProps) {
  return (
    <View style={[styles.wrapper, compact && styles.compact]}>
      <View style={styles.iconTile}>
        <Icon name={icon} size={compact ? 20 : 24} color={colors.accent} />
      </View>
      <View style={styles.copy}>
        <AppText variant={compact ? 'smallStrong' : 'h4'} style={styles.title}>
          {title}
        </AppText>
        <AppText variant="small" tone="tertiary" style={styles.description}>
          {description}
        </AppText>
      </View>
      {action ? <View style={styles.action}>{action}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.giant,
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    borderRadius: radius.lg,
    backgroundColor: 'rgba(139, 92, 246, 0.03)',
  },
  compact: {
    paddingVertical: spacing.xxl,
    gap: spacing.md,
  },
  iconTile: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentSoft,
    borderWidth: 1,
    borderColor: colors.accentBorder,
  },
  copy: {
    alignItems: 'center',
    gap: spacing.xs,
    maxWidth: 420,
  },
  title: {
    textAlign: 'center',
  },
  description: {
    textAlign: 'center',
  },
  action: {
    marginTop: spacing.xs,
  },
});
