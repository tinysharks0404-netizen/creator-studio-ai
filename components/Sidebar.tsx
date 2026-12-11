import { Link, usePathname } from 'expo-router';
import type { Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Avatar } from '@/components/Avatar';
import { Icon } from '@/components/Icon';
import type { IconName } from '@/components/Icon';
import { Logo } from '@/components/Logo';
import { UsageMeter } from '@/components/UsageMeter';
import { colors, layout, radius, spacing } from '@/constants/Colors';
import { SIDEBAR_LINKS } from '@/constants/Features';
import { demoProfile, demoUsage } from '@/fixtures/studio';

export function Sidebar() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const [toolsOpen, setToolsOpen] = useState(true);
  const toolsActive = SIDEBAR_LINKS[1]?.children?.some((child) => child.href === pathname);

  return (
    <View style={[styles.sidebar, { paddingTop: insets.top + spacing.xxl }]}>
      <View style={styles.brandBlock}>
        <Link href="/" asChild>
          <Pressable accessibilityRole="link" accessibilityLabel="Creator Studio AI home">
            <Logo size={34} />
          </Pressable>
        </Link>
        <View style={styles.previewPill}>
          <View style={styles.previewDot} />
          <AppText variant="micro" tone="secondary">
            Stage 1 · interface preview
          </AppText>
        </View>
      </View>

      <ScrollView
        style={styles.navScroll}
        contentContainerStyle={styles.navContent}
        showsVerticalScrollIndicator={false}
      >
        <AppText variant="eyebrow" tone="tertiary" style={styles.sectionLabel}>
          Workspace
        </AppText>
        <View style={styles.navList}>
          {SIDEBAR_LINKS.map((item) => {
            if (item.children) {
              return (
                <View key={item.label}>
                  <SidebarRow
                    icon={item.icon}
                    label={item.label}
                    active={!!toolsActive}
                    onPress={() => setToolsOpen((open) => !open)}
                    rightIcon={toolsOpen ? 'chevron-down' : 'chevron-forward'}
                    accessibilityState={{ expanded: toolsOpen }}
                  />
                  {toolsOpen ? (
                    <View style={styles.children}>
                      {item.children.map((child) => (
                        <SidebarRow
                          key={child.label}
                          icon={child.icon}
                          label={child.label}
                          href={child.href}
                          active={pathname === child.href}
                          child
                        />
                      ))}
                    </View>
                  ) : null}
                </View>
              );
            }

            if (!item.href) return null;
            return (
              <SidebarRow
                key={item.label}
                icon={item.icon}
                label={item.label}
                href={item.href}
                active={pathname === item.href}
              />
            );
          })}
        </View>

        <AppText variant="eyebrow" tone="tertiary" style={styles.sectionLabel}>
          This month
        </AppText>
        <View style={styles.usageCard}>
          <UsageMeter
            used={demoUsage.used}
            limit={demoUsage.limit}
            label="Generations"
            resetsOn={demoUsage.resetsOn}
            compact
          />
          <Link href="/pricing" asChild>
            <Pressable accessibilityRole="link" style={styles.upgradeLink}>
              <AppText variant="micro" tone="accent">
                View plans
              </AppText>
              <Icon name="arrow-forward" size={13} color={colors.accent} />
            </Pressable>
          </Link>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Link href="/profile" asChild>
          <Pressable
            accessibilityRole="link"
            accessibilityLabel={`Profile: ${demoProfile.name}. Plan: ${demoProfile.planName}`}
            style={styles.profileRow}
          >
            <Avatar initials={demoProfile.initials} size={36} />
            <View style={styles.profileCopy}>
              <AppText variant="smallStrong" numberOfLines={1}>
                {demoProfile.name}
              </AppText>
              <AppText variant="micro" tone="tertiary" numberOfLines={1}>
                {demoProfile.planName} plan
              </AppText>
            </View>
            <Icon name="chevron-forward" size={16} color={colors.textTertiary} />
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

interface SidebarRowProps {
  icon: IconName;
  label: string;
  href?: Href;
  active?: boolean;
  onPress?: () => void;
  rightIcon?: IconName;
  child?: boolean;
  accessibilityState?: { expanded?: boolean };
}

function SidebarRow({
  icon,
  label,
  href,
  active = false,
  onPress,
  rightIcon,
  child = false,
  accessibilityState,
}: SidebarRowProps) {
  const [hovered, setHovered] = useState(false);

  const content = (
    <Pressable
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      accessibilityRole={href ? 'link' : 'button'}
      accessibilityLabel={label}
      accessibilityState={{ selected: active, ...accessibilityState }}
      style={StyleSheet.flatten([
        child ? styles.childItem : styles.navItem,
        hovered && !active && styles.navItemHovered,
        active && styles.navItemActive,
        active && !child && styles.navItemWithBar,
      ])}
    >
      <Icon name={icon} size={child ? 16 : 19} color={active ? colors.accent : colors.textSecondary} />
      <AppText
        variant={child ? 'small' : 'smallStrong'}
        tone={active ? 'primary' : 'secondary'}
        style={styles.navLabel}
      >
        {label}
      </AppText>
      {rightIcon ? <Icon name={rightIcon} size={15} color={colors.textTertiary} /> : null}
    </Pressable>
  );

  if (href) {
    return (
      <Link href={href} asChild>
        {content}
      </Link>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  sidebar: {
    width: layout.sidebarWidth,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    backgroundColor: colors.bg,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    height: '100%',
  },
  brandBlock: {
    gap: spacing.md,
    paddingHorizontal: spacing.xs,
    paddingBottom: spacing.xxl,
  },
  previewPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    backgroundColor: colors.surface,
  },
  previewDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.warning,
  },
  navScroll: {
    flex: 1,
  },
  navContent: {
    gap: spacing.sm,
    paddingBottom: spacing.xl,
  },
  sectionLabel: {
    paddingHorizontal: spacing.md,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  navList: {
    gap: spacing.xxs,
  },
  navItem: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    position: 'relative',
  },
  navItemHovered: {
    backgroundColor: colors.surface,
  },
  navItemActive: {
    backgroundColor: colors.accentSoft,
  },
  navItemWithBar: {
    borderLeftWidth: 2,
    borderLeftColor: colors.accent,
    paddingLeft: spacing.md - 2,
  },
  navLabel: {
    flex: 1,
  },
  children: {
    gap: spacing.xxs,
    marginTop: spacing.xxs,
    marginBottom: spacing.sm,
    marginLeft: spacing.lg,
    borderLeftWidth: 1,
    borderLeftColor: colors.border,
    paddingLeft: spacing.md,
  },
  childItem: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
  },
  usageCard: {
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    padding: spacing.md,
    marginHorizontal: spacing.xs,
  },
  upgradeLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    paddingVertical: spacing.xs,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    minHeight: 52,
  },
  profileCopy: {
    flex: 1,
    minWidth: 0,
  },
});
