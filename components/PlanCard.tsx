import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { PrimaryButton } from '@/components/PrimaryButton';
import { colors, fonts, radius, spacing } from '@/constants/Colors';
import type { Plan } from '@/types';

interface PlanCardProps {
  plan: Plan;
  compact?: boolean;
}

export function PlanCard({ plan, compact = false }: PlanCardProps) {
  const isFree = plan.id === 'free';
  const visibleFeatures = compact ? plan.features.slice(0, 3) : plan.features;

  return (
    <View
      style={[
        styles.card,
        compact && styles.cardCompact,
        plan.highlighted && styles.cardHighlighted,
      ]}
    >
      {plan.highlighted ? (
        <LinearGradient
          colors={['rgba(139, 92, 246, 0.22)', 'rgba(99, 102, 241, 0.04)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.highlightWash}
        />
      ) : null}

      <View style={styles.header}>
        <AppText variant="h4" style={styles.name}>
          {plan.name}
        </AppText>
        {plan.highlighted ? (
          <View style={styles.popular}>
            <AppText variant="micro" style={{ color: colors.accentText }}>
              Most popular
            </AppText>
          </View>
        ) : null}
      </View>

      <View style={styles.priceRow}>
        <AppText style={styles.price}>₹{plan.price.toLocaleString('en-IN')}</AppText>
        <AppText variant="small" tone="tertiary">
          /month
        </AppText>
      </View>
      <AppText variant="small" tone="secondary">
        {plan.tagline}
      </AppText>

      <View style={styles.generations}>
        <Icon name="flash-outline" size={13} color={colors.accent} />
        <AppText variant="micro" tone="accent">
          {plan.generations}
        </AppText>
      </View>

      <View style={styles.divider} />

      <View style={styles.features}>
        {visibleFeatures.map((feature) => (
          <View key={feature} style={styles.featureRow}>
            <Icon name="checkmark" size={14} color={colors.accent} />
            <AppText variant="small" tone="secondary" style={styles.featureText}>
              {feature}
            </AppText>
          </View>
        ))}
      </View>

      <View style={styles.cta}>
        {compact ? (
          <PrimaryButton
            label="See full plan"
            variant="ghost"
            size="sm"
            href="/pricing"
            iconRight="arrow-forward"
            fullWidth
          />
        ) : (
          <>
            <PrimaryButton
              label={plan.cta}
              href={isFree ? '/dashboard' : undefined}
              disabled={!isFree}
              variant={plan.highlighted ? 'primary' : 'secondary'}
              size="sm"
              fullWidth
            />
            {!isFree ? (
              <AppText variant="micro" tone="tertiary" style={styles.note}>
                Payments open in Stage 2
              </AppText>
            ) : (
              <AppText variant="micro" tone="tertiary" style={styles.note}>
                No card required
              </AppText>
            )}
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 0,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.xxl,
    gap: spacing.md,
    overflow: 'hidden',
  },
  cardCompact: {
    padding: spacing.xl,
  },
  cardHighlighted: {
    borderColor: colors.accentBorder,
  },
  highlightWash: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 160,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  name: {
    flexShrink: 1,
  },
  popular: {
    borderWidth: 1,
    borderColor: colors.accentBorder,
    backgroundColor: colors.accentSoft,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
    marginTop: spacing.xs,
  },
  price: {
    color: colors.text,
    fontSize: 34,
    lineHeight: 40,
    letterSpacing: -1.2,
    fontFamily: fonts.display,
    fontVariant: ['tabular-nums'],
  },
  generations: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: spacing.xs,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.xs,
  },
  features: {
    gap: spacing.sm,
    flex: 1,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  featureText: {
    flex: 1,
  },
  cta: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  note: {
    textAlign: 'center',
  },
});
