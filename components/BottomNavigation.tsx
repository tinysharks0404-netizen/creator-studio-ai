import { Link, usePathname } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { CreateSheet } from '@/components/CreateSheet';
import { Icon } from '@/components/Icon';
import type { IconName } from '@/components/Icon';
import { colors, layout, radius, spacing } from '@/constants/Colors';

const TABS: { label: string; href: '/dashboard' | '/calendar' | '/profile'; icon: IconName; activeIcon: IconName }[] = [
  { label: 'Dashboard', href: '/dashboard', icon: 'grid-outline', activeIcon: 'grid' },
  { label: 'Calendar', href: '/calendar', icon: 'calendar-outline', activeIcon: 'calendar' },
  { label: 'Profile', href: '/profile', icon: 'person-outline', activeIcon: 'person' },
];

export function BottomNavigation() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <>
      <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 6) }]}>
        {TABS[0] ? <TabItem tab={TABS[0]} active={pathname === TABS[0].href} /> : null}

        <View style={styles.tabSlot}>
          <Pressable
            onPress={() => setCreateOpen(true)}
            accessibilityRole="button"
            accessibilityLabel="Create new content"
            accessibilityHint="Opens the list of AI tools"
            style={({ pressed }) => [styles.createButton, pressed && styles.createPressed]}
          >
            <View style={styles.createTile}>
              <Icon name="add" size={24} color={colors.onAccent} />
            </View>
            <AppText variant="micro" tone="secondary" style={styles.tabLabel}>
              Create
            </AppText>
          </Pressable>
        </View>

        {TABS.slice(1).map((tab) => (
          <TabItem key={tab.href} tab={tab} active={pathname === tab.href} />
        ))}
      </View>

      <CreateSheet visible={createOpen} onClose={() => setCreateOpen(false)} />
    </>
  );
}

function TabItem({
  tab,
  active,
}: {
  tab: { label: string; href: '/dashboard' | '/calendar' | '/profile'; icon: IconName; activeIcon: IconName };
  active: boolean;
}) {
  return (
    <Link href={tab.href} asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={tab.label}
        accessibilityState={{ selected: active }}
        style={styles.tabSlot}
      >
        <View style={styles.tabContent}>
          <Icon
            name={active ? tab.activeIcon : tab.icon}
            size={22}
            color={active ? colors.accent : colors.textTertiary}
          />
          <AppText
            variant="micro"
            tone={active ? 'primary' : 'tertiary'}
            style={styles.tabLabel}
          >
            {tab.label}
          </AppText>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingTop: 6,
    paddingHorizontal: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
    minHeight: layout.bottomNavHeight,
  },
  tabSlot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    minHeight: 48,
  },
  tabLabel: {
    letterSpacing: 0.2,
  },
  createButton: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    minHeight: 48,
    paddingHorizontal: spacing.sm,
  },
  createPressed: {
    opacity: 0.85,
  },
  createTile: {
    width: 40,
    height: 32,
    borderRadius: radius.md,
    backgroundColor: colors.accentDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
