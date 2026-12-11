import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { colors, radius, spacing } from '@/constants/Colors';
import type { ContentStatus } from '@/types';

export function StatusBadge({ status }: { status: ContentStatus }) {
  const published = status === 'published';
  return (
    <View
      style={[styles.badge, published ? styles.published : styles.draft]}
      accessibilityLabel={published ? 'Status: published' : 'Status: draft'}
    >
      <View style={[styles.dot, { backgroundColor: published ? colors.success : colors.warning }]} />
      <AppText variant="micro" style={{ color: published ? colors.success : colors.warning }}>
        {published ? 'Published' : 'Draft'}
      </AppText>
    </View>
  );
}

export function CountBadge({ label, icon }: { label: string; icon?: 'time-outline' }) {
  return (
    <View style={[styles.badge, styles.neutral]}>
      {icon ? <Icon name={icon} size={12} color={colors.textSecondary} /> : null}
      <AppText variant="micro" tone="secondary">
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: radius.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  published: {
    backgroundColor: colors.successSoft,
    borderColor: 'rgba(52, 211, 153, 0.28)',
  },
  draft: {
    backgroundColor: colors.warningSoft,
    borderColor: 'rgba(251, 191, 36, 0.28)',
  },
  neutral: {
    backgroundColor: colors.surfaceRaised,
    borderColor: colors.border,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
});
