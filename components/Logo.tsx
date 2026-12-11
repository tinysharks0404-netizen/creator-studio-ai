import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { colors, fonts } from '@/constants/Colors';

interface LogoProps {
  size?: number;
  compact?: boolean;
  showWordmark?: boolean;
}

export function Logo({ size = 32, compact = false, showWordmark = true }: LogoProps) {
  return (
    <View style={styles.row}>
      <LinearGradient
        colors={[colors.accent, colors.accentAlt]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.mark, { width: size, height: size, borderRadius: size * 0.3 }]}
      >
        <Icon name="sparkles" size={size * 0.54} color={colors.onAccent} />
      </LinearGradient>
      {showWordmark ? (
        <View style={styles.wordmark}>
          <AppText
            style={[styles.name, { fontSize: compact ? 15 : 17, lineHeight: compact ? 20 : 22 }]}
            numberOfLines={1}
          >
            Creator Studio{' '}
            <AppText
              style={[
                styles.ai,
                { fontSize: compact ? 15 : 17, lineHeight: compact ? 20 : 22 },
              ]}
            >
              AI
            </AppText>
          </AppText>
          {!compact ? (
            <AppText variant="micro" tone="tertiary" style={styles.tagline} numberOfLines={1}>
              Create smarter. Grow faster.
            </AppText>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  mark: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  wordmark: {
    justifyContent: 'center',
  },
  name: {
    fontFamily: fonts.display,
    color: colors.text,
    letterSpacing: -0.4,
  },
  ai: {
    color: colors.accentText,
    fontFamily: fonts.display,
    letterSpacing: -0.4,
  },
  tagline: {
    letterSpacing: 0.1,
    marginTop: 1,
  },
});
