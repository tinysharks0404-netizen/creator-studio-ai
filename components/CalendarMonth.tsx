import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { colors, radius, spacing } from '@/constants/Colors';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import type { ContentItem } from '@/types';
import { getMonthCells, toISODate, WEEKDAYS } from '@/utils/date';

const CELL_WIDTH = '14.2857%' as const;

interface CalendarMonthProps {
  month: Date;
  items: ContentItem[];
  selectedISO: string | null;
  onSelectDay: (iso: string | null) => void;
}

export function CalendarMonth({ month, items, selectedISO, onSelectDay }: CalendarMonthProps) {
  const { isDesktop, isPhone } = useBreakpoint();
  const todayISO = toISODate(new Date());
  const cells = useMemo(() => getMonthCells(month), [month]);
  const byDate = useMemo(() => {
    const map = new Map<string, ContentItem[]>();
    for (const item of items) {
      const list = map.get(item.date) ?? [];
      list.push(item);
      map.set(item.date, list);
    }
    return map;
  }, [items]);

  return (
    <View style={styles.wrapper}>
      <View style={styles.weekRow}>
        {WEEKDAYS.map((day) => (
          <View key={day} style={styles.weekCell}>
            <AppText variant="micro" tone="tertiary" style={styles.weekLabel}>
              {isPhone ? day.slice(0, 1) : day}
            </AppText>
          </View>
        ))}
      </View>
      <View style={styles.grid}>
        {cells.map((cell) => {
          const dayItems = byDate.get(cell.iso) ?? [];
          const selected = selectedISO === cell.iso;
          const isToday = cell.iso === todayISO;
          const published = dayItems.filter((item) => item.status === 'published').length;
          const drafts = dayItems.length - published;
          const readableDate = new Date(cell.iso + 'T12:00:00').toLocaleDateString('en-IN', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
          });

          return (
            <Pressable
              key={cell.iso}
              onPress={() => onSelectDay(selected ? null : cell.iso)}
              accessibilityRole="button"
              accessibilityLabel={`${readableDate}. ${dayItems.length === 0 ? 'No content' : `${dayItems.length} item${dayItems.length === 1 ? '' : 's'}`}`}
              accessibilityState={{ selected }}
              style={[
                styles.cell,
                { minHeight: isDesktop ? 92 : isPhone ? 62 : 76 },
                selected && styles.cellSelected,
              ]}
            >
              <View style={styles.cellTop}>
                <View style={[styles.dayNumber, isToday && styles.todayNumber]}>
                  <AppText
                    variant="micro"
                    tone={selected || isToday ? 'primary' : cell.inMonth ? 'secondary' : 'tertiary'}
                    style={[styles.dayText, !cell.inMonth && !selected && styles.outsideDay]}
                  >
                    {cell.day}
                  </AppText>
                </View>
                {dayItems.length > 2 ? (
                  <AppText variant="micro" tone="tertiary" style={styles.more}>
                    +{dayItems.length - 2}
                  </AppText>
                ) : null}
              </View>

              {isDesktop && dayItems.length > 0 ? (
                <View style={styles.titles}>
                  {dayItems.slice(0, 2).map((item) => (
                    <View key={item.id} style={styles.titleRow}>
                      <View
                        style={[
                          styles.dot,
                          { backgroundColor: item.status === 'published' ? colors.success : colors.warning },
                        ]}
                      />
                      <AppText variant="micro" tone="secondary" numberOfLines={4} style={styles.titleText}>
                        {item.title}
                      </AppText>
                    </View>
                  ))}
                </View>
              ) : (
                <View style={styles.dots}>
                  {published > 0 ? <View style={[styles.dot, { backgroundColor: colors.success }]} /> : null}
                  {drafts > 0 ? <View style={[styles.dot, { backgroundColor: colors.warning }]} /> : null}
                  {!isDesktop && dayItems.length > 0 ? (
                    <View style={[styles.dot, styles.dotGhost]} />
                  ) : null}
                </View>
              )}
            </Pressable>
          );
        })}
      </View>
      <View style={styles.legend}>
        <LegendDot color={colors.success} label="Published" />
        <LegendDot color={colors.warning} label="Draft" />
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: colors.accent }]} />
          <AppText variant="micro" tone="tertiary">
            Today
          </AppText>
        </View>
      </View>
    </View>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <AppText variant="micro" tone="tertiary">
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  weekRow: {
    flexDirection: 'row',
  },
  weekCell: {
    width: CELL_WIDTH,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  weekLabel: {
    letterSpacing: 0.6,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderColor: colors.grid,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  cell: {
    width: CELL_WIDTH,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.grid,
    padding: 6,
    gap: spacing.xs,
    justifyContent: 'space-between',
  },
  cellSelected: {
    backgroundColor: colors.accentSoft,
  },
  cellTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 2,
  },
  dayNumber: {
    minWidth: 22,
    height: 22,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  todayNumber: {
    backgroundColor: colors.accentDeep,
  },
  dayText: {
    fontVariant: ['tabular-nums'],
  },
  outsideDay: {
    color: colors.textTertiary,
  },
  more: {
    fontVariant: ['tabular-nums'],
  },
  titles: {
    gap: 3,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 4,
  },
  titleText: {
    flex: 1,
    fontSize: 10.5,
    lineHeight: 14,
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    minHeight: 8,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
  dotGhost: {
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.lg,
    marginTop: spacing.xs,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});
