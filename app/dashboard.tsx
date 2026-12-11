import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Avatar } from '@/components/Avatar';
import { CountBadge, StatusBadge } from '@/components/Badge';
import { Card } from '@/components/Card';
import { CreateSheet } from '@/components/CreateSheet';
import { FeatureCard } from '@/components/FeatureCard';
import { Icon } from '@/components/Icon';
import { PageHeader } from '@/components/PageHeader';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';
import { UsageMeter } from '@/components/UsageMeter';
import { colors, radius, spacing } from '@/constants/Colors';
import { PLATFORM_ICON, PLATFORM_LABEL, TOOLS } from '@/constants/Features';
import { demoContent, demoProfile, demoUsage, recentContent } from '@/fixtures/studio';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { formatFullDate } from '@/utils/date';

export default function DashboardScreen() {
  const { isDesktop, isPhone } = useBreakpoint();
  const [createOpen, setCreateOpen] = useState(false);

  const drafts = demoContent.filter((item) => item.status === 'draft').length;
  const published = demoContent.filter((item) => item.status === 'published').length;
  const firstName = demoProfile.name.split(' ')[0];

  return (
    <Screen>
      <PageHeader
        eyebrow="Dashboard"
        title={`Welcome back, ${firstName}.`}
        description="Your briefs, your tools and the month ahead — all in one quiet workspace."
        actions={
          <PrimaryButton
            label="Create content"
            icon="add"
            onPress={() => setCreateOpen(true)}
          />
        }
      />

      <View style={[styles.layout, isDesktop && styles.layoutDesktop]}>
        <View style={styles.mainColumn}>
          <View style={styles.statsCard}>
            <StatCell value={String(demoContent.length)} label="Posts this month" icon="calendar-outline" />
            <StatCell value={String(drafts)} label="Drafts open" icon="document-text-outline" />
            <StatCell value={String(published)} label="Published" icon="checkmark-circle" />
          </View>

          <View style={styles.block}>
            <View style={styles.blockHeader}>
              <View style={styles.blockTitle}>
                <AppText variant="h3">Your tools</AppText>
                <AppText variant="small" tone="tertiary">
                  Four jobs, one studio.
                </AppText>
              </View>
              <Link href="/calendar" asChild>
                <Pressable accessibilityRole="link" style={styles.textLink}>
                  <AppText variant="smallStrong" tone="accent">
                    View calendar
                  </AppText>
                  <Icon name="arrow-forward" size={14} color={colors.accent} />
                </Pressable>
              </Link>
            </View>
            <View style={styles.toolGrid}>
              {TOOLS.map((tool) => (
                <View
                  key={tool.id}
                  style={{ width: (isPhone ? '100%' : '48.6%') as `${number}%` }}
                >
                  <FeatureCard
                    icon={tool.icon}
                    title={tool.title}
                    description={tool.description}
                    href={tool.href}
                    footer="Open tool"
                  />
                </View>
              ))}
            </View>
          </View>

          <Card padding="none" style={styles.recentCard}>
            <View style={styles.recentHeader}>
              <View style={styles.blockTitle}>
                <AppText variant="h3">Recent content</AppText>
                <AppText variant="small" tone="tertiary">
                  Sample entries for Stage 1
                </AppText>
              </View>
              <Link href="/calendar" asChild>
                <Pressable accessibilityRole="link" style={styles.textLink}>
                  <AppText variant="smallStrong" tone="accent">
                    Open calendar
                  </AppText>
                  <Icon name="arrow-forward" size={14} color={colors.accent} />
                </Pressable>
              </Link>
            </View>

            {recentContent.length === 0 ? (
              <View style={styles.recentEmpty}>
                <AppText variant="small" tone="tertiary">
                  Nothing here yet. Plan your first post in the calendar.
                </AppText>
                <PrimaryButton label="Add content" href="/calendar" size="sm" variant="secondary" />
              </View>
            ) : (
              recentContent.map((item) => (
                <View key={item.id} style={styles.contentRow}>
                  <View style={styles.platformTile}>
                    <Icon name={PLATFORM_ICON[item.platform]} size={17} color={colors.textSecondary} />
                  </View>
                  <View style={styles.contentCopy}>
                    <AppText variant="smallStrong" numberOfLines={2}>
                      {item.title}
                    </AppText>
                    <View style={styles.contentMeta}>
                      <AppText variant="micro" tone="tertiary">
                        {PLATFORM_LABEL[item.platform]}
                      </AppText>
                      <View style={styles.metaDot} />
                      <AppText variant="micro" tone="tertiary">
                        {item.format}
                      </AppText>
                      <View style={styles.metaDot} />
                      <AppText variant="micro" tone="tertiary">
                        {formatFullDate(item.date)}
                      </AppText>
                    </View>
                  </View>
                  <StatusBadge status={item.status} />
                </View>
              ))
            )}
          </Card>
        </View>

        <View style={styles.asideColumn}>
          <Card padding="lg" style={styles.profileCard}>
            <View style={styles.profileTop}>
              <Avatar initials={demoProfile.initials} size={56} />
              <View style={styles.profileCopy}>
                <AppText variant="h4" numberOfLines={1}>
                  {demoProfile.name}
                </AppText>
                <AppText variant="small" tone="tertiary" numberOfLines={1}>
                  {demoProfile.handle}
                </AppText>
              </View>
            </View>
            <View style={styles.profileMeta}>
              <CountBadge label={`${demoProfile.planName} plan`} />
              <CountBadge label={demoProfile.niche} icon="time-outline" />
            </View>
            <PrimaryButton
              label="Open profile"
              href="/profile"
              variant="secondary"
              size="sm"
              fullWidth
              iconRight="arrow-forward"
            />
          </Card>

          <Card padding="lg" style={styles.usageCard}>
            <View style={styles.usageHeader}>
              <AppText variant="h4">Usage</AppText>
              <View style={styles.stagePill}>
                <View style={styles.stageDot} />
                <AppText variant="micro" tone="tertiary">
                  Placeholder
                </AppText>
              </View>
            </View>
            <UsageMeter
              used={demoUsage.used}
              limit={demoUsage.limit}
              label={demoUsage.label}
              resetsOn={demoUsage.resetsOn}
            />
            <PrimaryButton
              label="View plans"
              href="/pricing"
              variant="ghost"
              size="sm"
              iconRight="chevron-forward"
            />
          </Card>

          <Card padding="md" style={styles.noteCard}>
            <View style={styles.noteRow}>
              <Icon name="information-circle-outline" size={16} color={colors.textTertiary} />
              <AppText variant="micro" tone="tertiary" style={styles.noteText}>
                Stage 1 loads labelled sample content from a fixtures file. Accounts, AI generation
                and checkout arrive in later stages.
              </AppText>
            </View>
          </Card>
        </View>
      </View>

      <CreateSheet visible={createOpen} onClose={() => setCreateOpen(false)} />
    </Screen>
  );
}

function StatCell({ value, label, icon }: { value: string; label: string; icon: 'calendar-outline' | 'document-text-outline' | 'checkmark-circle' }) {
  return (
    <View style={styles.statCell}>
      <View style={styles.statIcon}>
        <Icon name={icon} size={15} color={colors.accent} />
      </View>
      <AppText style={styles.statValue}>{value}</AppText>
      <AppText variant="micro" tone="tertiary" style={styles.statLabel}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  layout: {
    gap: spacing.xl,
  },
  layoutDesktop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.xxl,
  },
  mainColumn: {
    flex: 1.8,
    gap: spacing.xxl,
    minWidth: 0,
  },
  asideColumn: {
    flex: 1,
    gap: spacing.xl,
    minWidth: 0,
  },
  statsCard: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  statCell: {
    flex: 1,
    padding: spacing.lg,
    gap: spacing.xs,
    borderRightWidth: 1,
    borderRightColor: colors.border,
  },
  statIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentSoft,
    marginBottom: spacing.xs,
  },
  statValue: {
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.8,
    fontVariant: ['tabular-nums'],
    color: colors.text,
  },
  statLabel: {
    maxWidth: 120,
  },
  block: {
    gap: spacing.lg,
  },
  blockHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: spacing.md,
    flexWrap: 'wrap',
  },
  blockTitle: {
    gap: 2,
    flexShrink: 1,
  },
  textLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minHeight: 44,
  },
  toolGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
  },
  recentCard: {
    overflow: 'hidden',
  },
  recentHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: spacing.md,
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexWrap: 'wrap',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  platformTile: {
    width: 34,
    height: 34,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.border,
  },
  contentCopy: {
    flex: 1,
    gap: 2,
    minWidth: 0,
  },
  contentMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  metaDot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.textTertiary,
  },
  recentEmpty: {
    padding: spacing.xl,
    gap: spacing.md,
    alignItems: 'flex-start',
  },
  profileCard: {
    gap: spacing.lg,
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  profileCopy: {
    flex: 1,
    gap: 1,
    minWidth: 0,
  },
  profileMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  usageCard: {
    gap: spacing.lg,
  },
  usageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  stagePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  stageDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.warning,
  },
  noteCard: {
    backgroundColor: 'rgba(20, 20, 36, 0.5)',
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  noteText: {
    flex: 1,
  },
});
