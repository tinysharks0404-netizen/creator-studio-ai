import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Card } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { PageHeader } from '@/components/PageHeader';
import { PlanCard } from '@/components/PlanCard';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';
import { colors, radius, spacing } from '@/constants/Colors';
import { PLANS } from '@/constants/Features';
import { useBreakpoint } from '@/hooks/useBreakpoint';

export default function PricingScreen() {
  const { isDesktop, isTablet, isPhone } = useBreakpoint();
  const cardWidth: `${number}%` = isDesktop ? '23.9%' : isTablet ? '48.6%' : '100%';

  return (
    <Screen>
      <PageHeader
        eyebrow="Plans"
        title="Pricing that fits one creator or a whole shop."
        description="Every plan includes the four tools and the content calendar. You pay for volume, not for features hidden behind a wall."
      />

      <View style={styles.banner}>
        <Icon name="information-circle-outline" size={18} color={colors.accent} />
        <View style={styles.bannerCopy}>
          <AppText variant="smallStrong">Stage 1 is an interface preview</AppText>
          <AppText variant="small" tone="secondary">
            Checkout is not connected, so no payment can be taken. Paid plan buttons stay disabled
            until payments ship in Stage 2.
          </AppText>
        </View>
      </View>

      <View style={styles.grid}>
        {PLANS.map((plan) => (
          <View key={plan.id} style={[styles.cardWrap, { width: cardWidth }]}>
            <PlanCard plan={plan} />
          </View>
        ))}
      </View>

      <AppText variant="micro" tone="tertiary" style={styles.priceNote}>
        Prices in INR, per month. Taxes may apply once checkout is live. The Free plan needs no card.
      </AppText>

      <Card padding="lg" style={styles.scope}>
        <View style={styles.scopeRow}>
          <View style={styles.scopeCopy}>
            <AppText variant="eyebrow" tone="accent">
              What comes next
            </AppText>
            <AppText variant="h3">The honest roadmap for Stage 2.</AppText>
            <AppText variant="small" tone="secondary">
              This build is the foundation: navigation, every screen, responsive layouts and the
              complete brief workflow. The parts that touch money or outside services are deliberately
              not faked.
            </AppText>
          </View>
          <View style={styles.scopeList}>
            <ScopeRow icon="shield-checkmark-outline" label="Accounts and Supabase sync" />
            <ScopeRow icon="sparkles-outline" label="Live AI generation for all four tools" />
            <ScopeRow icon="card-outline" label="Razorpay or Stripe checkout for paid plans" />
          </View>
        </View>
      </Card>

      <View style={styles.cta}>
        <View style={styles.ctaCopy}>
          <AppText variant="h3">Not ready to choose?</AppText>
          <AppText variant="small" tone="secondary">
            Open the studio on the Free plan and build a month of briefs first.
          </AppText>
        </View>
        <PrimaryButton
          label="Start on Free"
          href="/dashboard"
          iconRight="arrow-forward"
          fullWidth={!isDesktop}
        />
      </View>
    </Screen>
  );
}

function ScopeRow({ icon, label }: { icon: 'shield-checkmark-outline' | 'sparkles-outline' | 'card-outline'; label: string }) {
  return (
    <View style={styles.scopeRowItem}>
      <View style={styles.scopeIcon}>
        <Icon name={icon} size={15} color={colors.accent} />
      </View>
      <AppText variant="small" tone="secondary">
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.accentBorder,
    backgroundColor: colors.accentSoft,
    marginBottom: spacing.xxl,
  },
  bannerCopy: {
    flex: 1,
    gap: 2,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
    alignItems: 'stretch',
  },
  cardWrap: {
    minWidth: 0,
  },
  priceNote: {
    marginTop: spacing.lg,
  },
  scope: {
    marginTop: spacing.xxxl,
  },
  scopeRow: {
    gap: spacing.xxl,
  },
  scopeCopy: {
    gap: spacing.sm,
    maxWidth: 640,
  },
  scopeList: {
    gap: spacing.md,
  },
  scopeRowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  scopeIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentSoft,
    borderWidth: 1,
    borderColor: colors.accentBorder,
  },
  cta: {
    marginTop: spacing.xxxl,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.xxl,
  },
  ctaCopy: {
    gap: spacing.xs,
    flex: 1,
    minWidth: 240,
  },
});
