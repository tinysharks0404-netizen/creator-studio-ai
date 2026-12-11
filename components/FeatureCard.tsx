import { Link } from 'expo-router';
import type { Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import type { IconName } from '@/components/Icon';
import { colors, radius, spacing } from '@/constants/Colors';

interface FeatureCardProps {
  icon: IconName;
  title: string;
  description: string;
  href?: Href;
  footer?: string;
  compact?: boolean;
}

export function FeatureCard({ icon, title, description, href, footer, compact = false }: FeatureCardProps) {
  const [hovered, setHovered] = useState(false);

  const body = (
    <>
      <View style={styles.top}>
        <View style={[styles.iconTile, hovered && styles.iconTileHovered]}>
          <Icon name={icon} size={20} color={colors.accent} />
        </View>
        {href ? (
          <View style={styles.arrow}>
            <Icon
              name="arrow-forward"
              size={16}
              color={hovered ? colors.accent : colors.textTertiary}
            />
          </View>
        ) : null}
      </View>
      <View style={styles.copy}>
        <AppText variant="h4">{title}</AppText>
        <AppText variant="small" tone="secondary" style={styles.description}>
          {description}
        </AppText>
      </View>
      {footer ? (
        <AppText variant="micro" tone={hovered ? 'accent' : 'tertiary'} style={styles.footer}>
          {footer}
        </AppText>
      ) : null}
    </>
  );

  if (!href) {
    return (
      <View style={[styles.card, compact && styles.cardCompact]}>
        <View style={styles.inner}>{body}</View>
      </View>
    );
  }

  return (
    <Link href={href} asChild>
      <Pressable
        onHoverIn={() => setHovered(true)}
        onHoverOut={() => setHovered(false)}
        accessibilityRole="link"
        accessibilityLabel={`${title}. ${description}`}
        style={StyleSheet.flatten([styles.card, hovered && styles.cardHovered, compact && styles.cardCompact])}
      >
        <View style={styles.inner}>{body}</View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    flex: 1,
    minWidth: 0,
  },
  cardHovered: {
    borderColor: colors.accentBorder,
    backgroundColor: colors.surfaceRaised,
  },
  cardCompact: {
    backgroundColor: 'transparent',
  },
  inner: {
    padding: spacing.xl,
    gap: spacing.lg,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconTile: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.accentSoft,
    borderWidth: 1,
    borderColor: colors.accentBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconTileHovered: {
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
  },
  arrow: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copy: {
    gap: spacing.xs,
  },
  description: {
    maxWidth: 340,
  },
  footer: {
    marginTop: 'auto',
  },
});
