import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { colors, layout } from '@/constants/Colors';
import { useBreakpoint } from '@/hooks/useBreakpoint';

interface ScreenProps {
  children: ReactNode;
  maxWidth?: number;
  scroll?: boolean;
  padded?: boolean;
}

export function Screen({ children, maxWidth = layout.contentMaxWidth, scroll = true, padded = true }: ScreenProps) {
  const { gutter, isDesktop } = useBreakpoint();

  const inner = (
    <View
      style={[
        styles.inner,
        {
          maxWidth,
          paddingHorizontal: padded ? gutter : 0,
          paddingTop: isDesktop ? 40 : 24,
          paddingBottom: isDesktop ? 64 : 40,
        },
      ]}
    >
      {children}
    </View>
  );

  if (!scroll) {
    return <View style={styles.fill}>{inner}</View>;
  }

  return (
    <ScrollView
      style={styles.fill}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
    >
      {inner}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
  },
  inner: {
    width: '100%',
    alignSelf: 'center',
  },
});
