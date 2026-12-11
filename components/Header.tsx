import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { Logo } from '@/components/Logo';
import { PrimaryButton } from '@/components/PrimaryButton';
import { colors, layout, radius, spacing } from '@/constants/Colors';
import { useBreakpoint } from '@/hooks/useBreakpoint';

interface HeaderProps {
  onPressFeatures?: () => void;
  onPressTools?: () => void;
}

export function Header({ onPressFeatures, onPressTools }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDesktop, gutter } = useBreakpoint();

  const closeMenu = () => setMenuOpen(false);

  return (
    <View style={styles.shell}>
      <View style={[styles.bar, { paddingHorizontal: gutter }]}>
        <Link href="/" asChild>
          <Pressable
            accessibilityRole="link"
            accessibilityLabel="Creator Studio AI, home"
            style={styles.brand}
          >
            <Logo size={30} compact={!isDesktop} />
          </Pressable>
        </Link>

        {isDesktop ? (
          <View style={styles.nav}>
            <Pressable
              onPress={onPressFeatures}
              accessibilityRole="link"
              accessibilityLabel="Jump to features"
              style={styles.link}
            >
              <AppText variant="smallStrong" tone="secondary">
                Features
              </AppText>
            </Pressable>
            <Pressable
              onPress={onPressTools}
              accessibilityRole="link"
              accessibilityLabel="Jump to the tools"
              style={styles.link}
            >
              <AppText variant="smallStrong" tone="secondary">
                Tools
              </AppText>
            </Pressable>
            <Link href="/pricing" asChild>
              <Pressable accessibilityRole="link" style={styles.link}>
                <AppText variant="smallStrong" tone="secondary">
                  Pricing
                </AppText>
              </Pressable>
            </Link>
          </View>
        ) : null}

        <View style={styles.actions}>
          {isDesktop ? (
            <PrimaryButton label="Open studio" href="/dashboard" size="sm" iconRight="arrow-forward" />
          ) : (
            <Pressable
              onPress={() => setMenuOpen((open) => !open)}
              accessibilityRole="button"
              accessibilityLabel={menuOpen ? 'Close menu' : 'Open menu'}
              accessibilityState={{ expanded: menuOpen }}
              style={styles.menuButton}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={22} color={colors.text} />
            </Pressable>
          )}
        </View>
      </View>

      {!isDesktop && menuOpen ? (
        <View style={[styles.mobileMenu, { paddingHorizontal: gutter }]}>
          <Pressable
            onPress={() => {
              closeMenu();
              onPressFeatures?.();
            }}
            accessibilityRole="link"
            style={styles.mobileLink}
          >
            <AppText variant="bodyStrong">Features</AppText>
            <Icon name="arrow-forward" size={16} color={colors.textTertiary} />
          </Pressable>
          <Pressable
            onPress={() => {
              closeMenu();
              onPressTools?.();
            }}
            accessibilityRole="link"
            style={styles.mobileLink}
          >
            <AppText variant="bodyStrong">AI tools</AppText>
            <Icon name="arrow-forward" size={16} color={colors.textTertiary} />
          </Pressable>
          <Link href="/pricing" asChild>
            <Pressable onPress={closeMenu} accessibilityRole="link" style={styles.mobileLink}>
              <AppText variant="bodyStrong">Pricing</AppText>
              <Icon name="arrow-forward" size={16} color={colors.textTertiary} />
            </Pressable>
          </Link>
          <PrimaryButton label="Open studio" href="/dashboard" fullWidth iconRight="arrow-forward" />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: 'rgba(11, 11, 20, 0.92)',
  },
  bar: {
    height: layout.headerHeight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.lg,
    width: '100%',
    maxWidth: layout.maxWidth + 96,
    alignSelf: 'center',
  },
  brand: {
    flexShrink: 1,
  },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxl,
  },
  link: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xs,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  menuButton: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  mobileMenu: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
    gap: spacing.xs,
  },
  mobileLink: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
});
