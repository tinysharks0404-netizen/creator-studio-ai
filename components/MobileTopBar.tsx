import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { Logo } from '@/components/Logo';
import { colors, layout, spacing } from '@/constants/Colors';
import { demoProfile } from '@/fixtures/studio';

export function MobileTopBar() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.shell, { paddingTop: insets.top }]}>
      <View style={styles.bar}>
        <Link href="/" asChild>
          <Pressable accessibilityRole="link" accessibilityLabel="Creator Studio AI home">
            <Logo size={26} compact />
          </Pressable>
        </Link>
        <Link href="/profile" asChild>
          <Pressable
            accessibilityRole="link"
            accessibilityLabel={`Profile: ${demoProfile.name}`}
            style={styles.profile}
          >
            <Avatar initials={demoProfile.initials} size={32} />
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    backgroundColor: colors.bg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  bar: {
    height: layout.headerHeight - 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
  },
  profile: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -6,
  },
});
