import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { colors, radius, spacing } from '@/constants/Colors';

interface UsageMeterProps {
  used: number;
  limit: number;
  label: string;
  resetsOn?: string;
  compact?: boolean;
  accessibilityLabel?: string;
}

export function UsageMeter({
  used,
  limit,
  label,
  resetsOn,
  compact = false,
  accessibilityLabel,
}: UsageMeterProps) {
  const ratio = Math.max(0, Math.min(1, used / limit));
  const percent = Math.round(ratio * 100);
  const meterName = accessibilityLabel || label;

  return (
    <View
      style={styles.wrapper}
      accessibilityRole="progressbar"
      accessibilityLabel={meterName}
      aria-label={meterName}
      accessibilityValue={{ min: 0, max: limit, now: used, text: `${used} of ${limit} used` }}
      aria-valuemin={0}
      aria-valuemax={limit}
      aria-valuenow={used}
      aria-valuetext={`${used} of ${limit} used`}
    >
      <View style={styles.row}>
        {label ? (
          <AppText variant={compact ? 'micro' : 'smallStrong'} tone={compact ? 'secondary' : 'primary'}>
            {label}
          </AppText>
        ) : null}
        <AppText variant="micro" tone="secondary" style={styles.count}>
          {used}/{limit}
        </AppText>
      </View>
      <View style={[styles.track, compact && styles.trackCompact]}>
        <LinearGradient
          colors={[colors.accent, colors.accentAlt]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.fill, { width: `${percent}%` }]}
        />
      </View>
      {!compact && resetsOn ? (
        <AppText variant="micro" tone="tertiary">
          Resets on {resetsOn}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  count: {
    fontVariant: ['tabular-nums'],
  },
  track: {
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255,255,255,0.07)',
    overflow: 'hidden',
  },
  trackCompact: {
    height: 5,
  },
  fill: {
    height: '100%',
    borderRadius: radius.pill,
  },
});
