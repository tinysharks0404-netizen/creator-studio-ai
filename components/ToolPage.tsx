import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { Icon } from '@/components/Icon';
import type { IconName } from '@/components/Icon';
import { PageHeader } from '@/components/PageHeader';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';
import { colors, radius, spacing } from '@/constants/Colors';
import { useBreakpoint } from '@/hooks/useBreakpoint';

interface ToolPageProps {
  eyebrow: string;
  title: string;
  description: string;
  icon: IconName;
  form: ReactNode;
  result: ToolResultProps;
  tips: string[];
  resultLabel: string;
}

export interface ToolResultProps {
  emptyTitle: string;
  emptyDescription: string;
  resultTitle: string;
  note: string;
  summary: { label: string; value: string }[] | null;
  onEdit: () => void;
}

export function ToolPage({
  eyebrow,
  title,
  description,
  icon,
  form,
  result,
  tips,
  resultLabel,
}: ToolPageProps) {
  const { isDesktop } = useBreakpoint();

  return (
    <Screen>
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        icon={
          <View style={styles.pageIcon}>
            <Icon name={icon} size={22} color={colors.accent} />
          </View>
        }
      />

      <View style={[styles.grid, isDesktop && styles.gridDesktop]}>
        <Card padding="lg" style={styles.formCard}>
          <View style={styles.cardHeader}>
            <AppText variant="h4">The brief</AppText>
            <AppText variant="micro" tone="tertiary">
              Generation arrives in Stage 2
            </AppText>
          </View>
          <View style={styles.formBody}>{form}</View>
        </Card>

        <View style={styles.aside}>
          <Card padding="lg">
            <View style={styles.cardHeader}>
              <AppText variant="h4">{resultLabel}</AppText>
              <View style={styles.stagePill}>
                <View style={styles.stageDot} />
                <AppText variant="micro" tone="secondary">
                  Stage 1
                </AppText>
              </View>
            </View>
            <View style={styles.resultBody}>
              <ToolResult {...result} />
            </View>
          </Card>

          <Card padding="lg" style={styles.tipsCard}>
            <AppText variant="smallStrong">Making a better brief</AppText>
            <View style={styles.tips}>
              {tips.map((tip) => (
                <View key={tip} style={styles.tipRow}>
                  <Icon name="checkmark" size={14} color={colors.accent} />
                  <AppText variant="small" tone="secondary" style={styles.tipText}>
                    {tip}
                  </AppText>
                </View>
              ))}
            </View>
          </Card>
        </View>
      </View>
    </Screen>
  );
}

export function ToolResult({ emptyTitle, emptyDescription, resultTitle, note, summary, onEdit }: ToolResultProps) {
  if (!summary) {
    return (
      <EmptyState
        icon="sparkles-outline"
        title={emptyTitle}
        description={emptyDescription}
        compact
      />
    );
  }

  return (
    <View
      style={styles.result}
      accessibilityLiveRegion="polite"
      aria-live="polite"
    >
      <View style={styles.readyPill}>
        <Icon name="checkmark-circle" size={14} color={colors.success} />
        <AppText variant="micro" style={{ color: colors.success }}>
          Brief captured
        </AppText>
      </View>
      <AppText variant="h4">{resultTitle}</AppText>
      <AppText variant="small" tone="secondary">
        {note}
      </AppText>

      <View style={styles.summary}>
        {summary.map((row) => (
          <View key={row.label} style={styles.summaryRow}>
            <AppText variant="micro" tone="tertiary" style={styles.summaryLabel}>
              {row.label}
            </AppText>
            <AppText variant="small" style={styles.summaryValue}>
              {row.value}
            </AppText>
          </View>
        ))}
      </View>

      <View style={styles.resultFooter}>
        <AppText variant="micro" tone="tertiary">
          No AI text was generated or invented in this stage.
        </AppText>
        <PrimaryButton
          label="Edit brief"
          variant="secondary"
          size="sm"
          icon="arrow-back"
          onPress={onEdit}
        />
      </View>
    </View>
  );
}

export function FormRow({ children }: { children: ReactNode }) {
  const { isDesktop } = useBreakpoint();
  return <View style={[styles.formRow, isDesktop && styles.formRowDesktop]}>{children}</View>;
}

export function FormField({ children, grow = false }: { children: ReactNode; grow?: boolean }) {
  return <View style={[styles.formField, grow && styles.formFieldGrow]}>{children}</View>;
}

export function SubmitRow({ children, hint }: { children: ReactNode; hint?: string }) {
  const { isDesktop } = useBreakpoint();
  return (
    <View style={[styles.submitRow, isDesktop && styles.submitRowDesktop]}>
      <View style={styles.submitAction}>{children}</View>
      {hint ? (
        <AppText variant="micro" tone="tertiary" style={styles.submitHint}>
          {hint}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  pageIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentSoft,
    borderWidth: 1,
    borderColor: colors.accentBorder,
    marginTop: spacing.sm,
  },
  grid: {
    gap: spacing.xl,
  },
  gridDesktop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.xxl,
  },
  formCard: {
    flex: 1.35,
    minWidth: 0,
  },
  aside: {
    flex: 1,
    gap: spacing.xl,
    minWidth: 0,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: spacing.xl,
    flexWrap: 'wrap',
  },
  formBody: {
    gap: spacing.xl,
  },
  formRow: {
    gap: spacing.lg,
  },
  formRowDesktop: {
    flexDirection: 'row',
  },
  formField: {
    flex: 1,
    minWidth: 0,
  },
  formFieldGrow: {
    flex: 1.4,
  },
  submitRow: {
    gap: spacing.md,
    paddingTop: spacing.xs,
  },
  submitRowDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  submitAction: {
    alignSelf: 'flex-start',
  },
  submitHint: {
    flex: 1,
    maxWidth: 240,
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
  resultBody: {
    gap: spacing.lg,
  },
  result: {
    gap: spacing.md,
  },
  readyPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.3)',
    backgroundColor: colors.successSoft,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  summary: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    overflow: 'hidden',
    marginTop: spacing.xs,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  summaryLabel: {
    paddingTop: 2,
    width: 108,
  },
  summaryValue: {
    flex: 1,
    textAlign: 'right',
  },
  resultFooter: {
    gap: spacing.md,
    marginTop: spacing.xs,
  },
  tipsCard: {
    gap: spacing.lg,
  },
  tips: {
    gap: spacing.md,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  tipText: {
    flex: 1,
  },
});
