import { useState } from 'react';
import { StyleSheet, Switch, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Avatar } from '@/components/Avatar';
import { CountBadge } from '@/components/Badge';
import { Card } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { PageHeader } from '@/components/PageHeader';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';
import { SelectField } from '@/components/SelectField';
import { UsageMeter } from '@/components/UsageMeter';
import { colors, radius, spacing } from '@/constants/Colors';
import { LANGUAGES } from '@/constants/Features';
import { demoProfile, demoUsage } from '@/fixtures/studio';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import type { LanguageId } from '@/types';

export default function ProfileScreen() {
  const { isDesktop } = useBreakpoint();
  const [language, setLanguage] = useState<LanguageId>(demoProfile.language);
  const [weeklySummary, setWeeklySummary] = useState(true);
  const [productUpdates, setProductUpdates] = useState(false);

  return (
    <Screen>
      <PageHeader
        eyebrow="Account"
        title="Profile & settings"
        description="Your studio identity and the preferences that shape every tool. Accounts connect in Stage 2."
      />

      <View style={[styles.layout, isDesktop && styles.layoutDesktop]}>
        <View style={styles.column}>
          <Card padding="lg" style={styles.profileCard}>
            <View style={styles.profileTop}>
              <Avatar initials={demoProfile.initials} size={72} />
              <View style={styles.profileCopy}>
                <AppText variant="h2" style={styles.name}>
                  {demoProfile.name}
                </AppText>
                <AppText variant="small" tone="tertiary">
                  {demoProfile.handle} · {demoProfile.email}
                </AppText>
                <View style={styles.badges}>
                  <CountBadge label={`${demoProfile.planName} plan`} />
                  <CountBadge label={demoProfile.niche} />
                </View>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.infoGrid}>
              <InfoRow label="Studio niche" value={demoProfile.niche} />
              <InfoRow label="Default language" value={LANGUAGES.find((item) => item.value === language)?.label ?? '—'} />
              <InfoRow label="Member since" value="This session" />
              <InfoRow label="Region" value="India" />
            </View>

            <View style={styles.profileFooter}>
              <PrimaryButton label="Edit profile" disabled size="sm" />
              <AppText variant="micro" tone="tertiary" style={styles.footerNote}>
                Profile editing connects with Supabase accounts in Stage 2.
              </AppText>
            </View>
          </Card>

          <Card padding="lg" style={styles.preferencesCard}>
            <View style={styles.cardHeader}>
              <AppText variant="h4">Preferences</AppText>
              <AppText variant="micro" tone="tertiary">
                This session
              </AppText>
            </View>

            <SelectField
              label="Default language for new briefs"
              options={LANGUAGES}
              value={language}
              onChange={setLanguage}
              helper="Each tool still lets you change the language for one post."
            />

            <View style={styles.divider} />

            <ToggleRow
              title="Weekly plan summary"
              description="A reminder to review the week ahead. Interface only in Stage 1."
              value={weeklySummary}
              onChange={setWeeklySummary}
            />
            <ToggleRow
              title="Product updates"
              description="Occasional notes when a new tool ships. Interface only in Stage 1."
              value={productUpdates}
              onChange={setProductUpdates}
            />

            <AppText variant="micro" tone="tertiary" style={styles.footerNote}>
              Preferences reset when the app restarts until accounts are connected.
            </AppText>
          </Card>
        </View>

        <View style={styles.column}>
          <Card padding="lg" style={styles.planCard}>
            <View style={styles.cardHeader}>
              <AppText variant="h4">Your plan</AppText>
              <View style={styles.stagePill}>
                <View style={styles.stageDot} />
                <AppText variant="micro" tone="tertiary">
                  Stage 1
                </AppText>
              </View>
            </View>

            <View style={styles.planRow}>
              <View>
                <AppText variant="h3">{demoProfile.planName}</AppText>
                <AppText variant="micro" tone="tertiary">
                  100 generations / month
                </AppText>
              </View>
              <View style={styles.planPrice}>
                <AppText style={styles.price}>₹99</AppText>
                <AppText variant="micro" tone="tertiary">
                  /month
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
              label="View all plans"
              href="/pricing"
              variant="secondary"
              size="sm"
              fullWidth
              iconRight="arrow-forward"
            />
            <AppText variant="micro" tone="tertiary">
              Billing is not connected in Stage 1. No plan can be purchased or charged.
            </AppText>
          </Card>

          <Card padding="lg" style={styles.scopeCard}>
            <AppText variant="h4">Stage 1 scope</AppText>
            <AppText variant="small" tone="secondary">
              What is live now, and what waits for your approval.
            </AppText>
            <View style={styles.scopeList}>
              <ScopeItem icon="checkmark-circle" label="Navigation, screens and responsive layout" live />
              <ScopeItem icon="checkmark-circle" label="Briefs, validation and calendar planning" live />
              <ScopeItem icon="time-outline" label="Accounts, AI generation and checkout" />
            </View>
            <View style={styles.buildNote}>
              <Icon name="information-circle-outline" size={15} color={colors.textTertiary} />
              <AppText variant="micro" tone="tertiary" style={styles.buildNoteText}>
                Nothing is sent to a server in this build. No API keys are stored in the app.
              </AppText>
            </View>
          </Card>
        </View>
      </View>
    </Screen>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <AppText variant="micro" tone="tertiary">
        {label}
      </AppText>
      <AppText variant="small" numberOfLines={1}>
        {value}
      </AppText>
    </View>
  );
}

function ToggleRow({
  title,
  description,
  value,
  onChange,
}: {
  title: string;
  description: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <View style={styles.toggleRow}>
      <View style={styles.toggleCopy}>
        <AppText variant="smallStrong">{title}</AppText>
        <AppText variant="micro" tone="tertiary">
          {description}
        </AppText>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        accessibilityLabel={title}
        trackColor={{ false: colors.surfaceHover, true: colors.accentDeep }}
        thumbColor={colors.text}
        ios_backgroundColor={colors.surfaceHover}
      />
    </View>
  );
}

function ScopeItem({
  icon,
  label,
  live = false,
}: {
  icon: 'checkmark-circle' | 'time-outline';
  label: string;
  live?: boolean;
}) {
  return (
    <View style={styles.scopeItem}>
      <Icon name={icon} size={15} color={live ? colors.success : colors.textTertiary} />
      <AppText variant="small" tone="secondary" style={styles.scopeText}>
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
  column: {
    flex: 1,
    gap: spacing.xl,
    minWidth: 0,
  },
  profileCard: {
    gap: spacing.xl,
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xl,
    flexWrap: 'wrap',
  },
  profileCopy: {
    flex: 1,
    gap: spacing.xs,
    minWidth: 200,
  },
  name: {
    letterSpacing: -0.6,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
  },
  infoRow: {
    flexGrow: 1,
    flexBasis: 140,
    gap: 2,
  },
  profileFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flexWrap: 'wrap',
  },
  footerNote: {
    flex: 1,
    minWidth: 180,
  },
  preferencesCard: {
    gap: spacing.xl,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    justifyContent: 'space-between',
  },
  toggleCopy: {
    flex: 1,
    gap: 2,
    minWidth: 0,
  },
  planCard: {
    gap: spacing.lg,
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
  planRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  planPrice: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: -0.6,
    color: colors.text,
    fontVariant: ['tabular-nums'],
  },
  scopeCard: {
    gap: spacing.md,
  },
  scopeList: {
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  scopeItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  scopeText: {
    flex: 1,
  },
  buildNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginTop: spacing.sm,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  buildNoteText: {
    flex: 1,
  },
});
