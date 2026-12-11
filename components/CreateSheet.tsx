import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { ModalSheet } from '@/components/ModalSheet';
import { colors, radius, spacing } from '@/constants/Colors';
import { TOOLS } from '@/constants/Features';

interface CreateSheetProps {
  visible: boolean;
  onClose: () => void;
}

export function CreateSheet({ visible, onClose }: CreateSheetProps) {
  const router = useRouter();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <ModalSheet
      visible={visible}
      onClose={onClose}
      title="What are we making?"
      description="Pick a tool. Each one asks only for what it needs."
    >
      <View style={styles.list}>
        {TOOLS.map((tool) => (
          <Pressable
            key={tool.id}
            onPress={() => {
              onClose();
              router.push(tool.href);
            }}
            onHoverIn={() => setHoveredId(tool.id)}
            onHoverOut={() => setHoveredId(null)}
            accessibilityRole="button"
            accessibilityLabel={tool.title}
            accessibilityHint={tool.description}
            style={[
              styles.row,
              hoveredId === tool.id && styles.rowHovered,
            ]}
          >
            <View style={styles.iconTile}>
              <Icon name={tool.icon} size={20} color={colors.accent} />
            </View>
            <View style={styles.copy}>
              <AppText variant="bodyStrong">{tool.title}</AppText>
              <AppText variant="small" tone="tertiary">
                {tool.description}
              </AppText>
            </View>
            <Icon name="chevron-forward" size={16} color={colors.textTertiary} />
          </Pressable>
        ))}
      </View>
      <AppText variant="micro" tone="tertiary">
        AI generation is not connected in Stage 1. You can build and review every brief today.
      </AppText>
    </ModalSheet>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.sm,
  },
  row: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceRaised,
  },
  rowHovered: {
    borderColor: colors.accentBorder,
    backgroundColor: colors.surfaceHover,
  },
  iconTile: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentSoft,
    borderWidth: 1,
    borderColor: colors.accentBorder,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
});
