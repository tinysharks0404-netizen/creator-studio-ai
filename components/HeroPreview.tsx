import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { UsageMeter } from '@/components/UsageMeter';
import { colors, fonts, radius, spacing } from '@/constants/Colors';
import { useBreakpoint } from '@/hooks/useBreakpoint';

const CHIPS = [
  { label: 'Instagram', icon: 'logo-instagram' as const, active: true },
  { label: 'YouTube', icon: 'logo-youtube' as const, active: false },
  { label: 'LinkedIn', icon: 'logo-linkedin' as const, active: false },
];

export function HeroPreview() {
  const { isPhone } = useBreakpoint();

  return (
    <View style={styles.wrapper}>
      <LinearGradient
        colors={['rgba(139, 92, 246, 0.28)', 'rgba(99, 102, 241, 0.08)', 'rgba(11, 11, 20, 0)']}
        start={{ x: 0.8, y: 0 }}
        end={{ x: 0.2, y: 1 }}
        style={styles.glow}
      />

      <View style={[styles.frame, isPhone && styles.framePhone]}>
        <View style={styles.chrome}>
          <View style={styles.windowDots}>
            <View style={[styles.windowDot, { backgroundColor: '#3A3A52' }]} />
            <View style={[styles.windowDot, { backgroundColor: '#3A3A52' }]} />
            <View style={[styles.windowDot, { backgroundColor: '#3A3A52' }]} />
          </View>
          <AppText variant="micro" tone="tertiary">
            studio / caption
          </AppText>
          <View style={styles.briefPill}>
            <View style={styles.briefDot} />
            <AppText variant="micro" tone="secondary">
              Brief
            </AppText>
          </View>
        </View>

        <View style={styles.body}>
          <View style={styles.chips}>
            {CHIPS.map((chip) => (
              <View key={chip.label} style={[styles.chip, chip.active && styles.chipActive]}>
                <Icon
                  name={chip.icon}
                  size={13}
                  color={chip.active ? colors.accent : colors.textTertiary}
                />
                <AppText
                  variant="micro"
                  tone={chip.active ? 'primary' : 'tertiary'}
                >
                  {chip.label}
                </AppText>
              </View>
            ))}
          </View>

          <View style={styles.inputMock}>
            <AppText variant="micro" tone="tertiary">
              Topic
            </AppText>
            <AppText variant="small" style={styles.topic}>
              Monsoon baking reel for home bakers
            </AppText>
          </View>

          <View style={styles.miniRow}>
            <View style={styles.miniField}>
              <AppText variant="micro" tone="tertiary">
                Language
              </AppText>
              <AppText variant="smallStrong">Hinglish</AppText>
            </View>
            <View style={styles.miniField}>
              <AppText variant="micro" tone="tertiary">
                Tone
              </AppText>
              <AppText variant="smallStrong">Friendly</AppText>
            </View>
          </View>

          <View style={styles.output}>
            <View style={styles.outputHeader}>
              <Icon name="sparkles" size={14} color={colors.accent} />
              <AppText variant="micro" tone="accent">
                Caption preview
              </AppText>
            </View>
            <View style={styles.placeholderBox}>
              <AppText variant="small" tone="tertiary" style={styles.placeholderText}>
                Your caption lands here once AI generation goes live in Stage 2.
              </AppText>
            </View>
            <AppText variant="micro" tone="tertiary">
              Stage 1 captures the brief — no invented copy.
            </AppText>
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.footerCopy}>
            <AppText variant="micro" tone="secondary">
              Generations
            </AppText>
            <AppText variant="micro" tone="tertiary">
              12 of 30 this month
            </AppText>
          </View>
          <View style={styles.footerMeter}>
            <UsageMeter
              used={12}
              limit={30}
              label=""
              accessibilityLabel="Generations used this month"
              compact
            />
          </View>
        </View>
      </View>

      <View style={[styles.floatingBadge, styles.badgeTop]}>
        <View style={styles.badgeIcon}>
          <Icon name="language-outline" size={14} color={colors.accent} />
        </View>
        <View>
          <AppText variant="micro" style={styles.badgeTitle}>
            7 languages
          </AppText>
          <AppText variant="micro" tone="tertiary">
            Per post, not per account
          </AppText>
        </View>
      </View>

      <View style={[styles.floatingBadge, styles.badgeBottom]}>
        <View style={styles.badgeIcon}>
          <Icon name="calendar-outline" size={14} color={colors.accent} />
        </View>
        <View>
          <AppText variant="micro" style={styles.badgeTitle}>
            One calendar
          </AppText>
          <AppText variant="micro" tone="tertiary">
            Drafts and published
          </AppText>
        </View>
      </View>

      <AppText variant="micro" tone="tertiary" style={styles.caption}>
        Product preview · sample brief
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    maxWidth: 470,
    alignSelf: 'center',
    position: 'relative',
    paddingVertical: spacing.xxl,
  },
  glow: {
    position: 'absolute',
    top: -40,
    right: -30,
    width: 380,
    height: 380,
    borderRadius: 190,
    opacity: 0.9,
  },
  frame: {
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: 'rgba(20, 20, 36, 0.94)',
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOpacity: 0.55,
    shadowRadius: 40,
    shadowOffset: { width: 0, height: 28 },
    elevation: 16,
  },
  framePhone: {
    borderRadius: radius.lg,
  },
  chrome: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    height: 42,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: 'rgba(9, 9, 18, 0.6)',
  },
  windowDots: {
    flexDirection: 'row',
    gap: 4,
    flex: 1,
  },
  windowDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  briefPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 1,
  },
  briefDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.success,
  },
  body: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceRaised,
  },
  chipActive: {
    borderColor: colors.accent,
    backgroundColor: colors.accentSoft,
  },
  inputMock: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceRaised,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: 3,
  },
  topic: {
    fontFamily: fonts.bodyMedium,
    color: colors.text,
  },
  miniRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  miniField: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceRaised,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: 2,
  },
  output: {
    borderWidth: 1,
    borderColor: colors.accentBorder,
    borderRadius: radius.md,
    backgroundColor: 'rgba(139, 92, 246, 0.07)',
    padding: spacing.md,
    gap: spacing.sm,
  },
  outputHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  placeholderBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: 'rgba(255,255,255,0.14)',
    borderRadius: radius.sm,
    padding: spacing.md,
    backgroundColor: 'rgba(11, 11, 20, 0.35)',
  },
  placeholderText: {
    lineHeight: 19,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  footerCopy: {
    gap: 1,
    flexShrink: 1,
  },
  footerMeter: {
    flex: 1,
    minWidth: 90,
  },
  floatingBadge: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: 'rgba(24, 24, 43, 0.96)',
    shadowColor: '#000000',
    shadowOpacity: 0.4,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },
  badgeTop: {
    top: 0,
    right: 4,
  },
  badgeBottom: {
    position: 'relative',
    alignSelf: 'flex-start',
    marginTop: -6,
    marginLeft: -6,
  },
  badgeIcon: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentSoft,
    borderWidth: 1,
    borderColor: colors.accentBorder,
  },
  badgeTitle: {
    color: colors.text,
  },
  caption: {
    marginTop: spacing.md,
    textAlign: 'center',
  },
});
