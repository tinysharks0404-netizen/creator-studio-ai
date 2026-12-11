import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { StatusBadge } from '@/components/Badge';
import { CalendarMonth } from '@/components/CalendarMonth';
import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { Icon } from '@/components/Icon';
import { InputField } from '@/components/InputField';
import { ModalSheet } from '@/components/ModalSheet';
import { OptionChips } from '@/components/OptionChips';
import { PageHeader } from '@/components/PageHeader';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';
import { SelectField } from '@/components/SelectField';
import { FormField, FormRow } from '@/components/ToolPage';
import { colors, radius, spacing } from '@/constants/Colors';
import { PLATFORM_ICON, PLATFORM_LABEL, PLATFORMS } from '@/constants/Features';
import { demoContent } from '@/fixtures/studio';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import type { ContentItem, ContentStatus, PlatformId } from '@/types';
import {
  addMonths,
  formatFullDate,
  formatLongDate,
  formatMonthYear,
  parseISODate,
  startOfMonth,
  toISODate,
} from '@/utils/date';

const STATUS_OPTIONS: { value: ContentStatus; label: string }[] = [
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
];

export default function CalendarScreen() {
  const { isDesktop } = useBreakpoint();
  const today = new Date();
  const todayISO = toISODate(today);

  const [month, setMonth] = useState(() => startOfMonth(today));
  const [items, setItems] = useState<ContentItem[]>(demoContent);
  const [selectedISO, setSelectedISO] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const [title, setTitle] = useState('');
  const [platform, setPlatform] = useState<PlatformId | undefined>(undefined);
  const [status, setStatus] = useState<ContentStatus>('draft');
  const [dateISO, setDateISO] = useState(todayISO);
  const [errors, setErrors] = useState<{ title?: string; platform?: string }>({});

  const monthPrefix = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}`;

  const monthItems = useMemo(
    () => items.filter((item) => item.date.startsWith(monthPrefix)).sort((a, b) => a.date.localeCompare(b.date)),
    [items, monthPrefix]
  );

  const agendaItems = useMemo(() => {
    const source = selectedISO ? items.filter((item) => item.date === selectedISO) : monthItems;
    return [...source].sort((a, b) => a.date.localeCompare(b.date));
  }, [items, monthItems, selectedISO]);

  const drafts = monthItems.filter((item) => item.status === 'draft').length;
  const published = monthItems.length - drafts;

  const openModal = () => {
    setTitle('');
    setPlatform(undefined);
    setStatus('draft');
    setDateISO(selectedISO ?? todayISO);
    setErrors({});
    setModalOpen(true);
  };

  const shiftDate = (delta: number) => {
    const date = parseISODate(dateISO);
    date.setDate(date.getDate() + delta);
    setDateISO(toISODate(date));
  };

  const saveItem = () => {
    const nextErrors: { title?: string; platform?: string } = {};
    if (title.trim().length < 3) nextErrors.title = 'Give the post a title of at least 3 characters.';
    if (!platform) nextErrors.platform = 'Choose the platform for this post.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !platform) return;

    const newItem: ContentItem = {
      id: `local-${Date.now()}`,
      title: title.trim(),
      platform,
      format: 'Post',
      status,
      date: dateISO,
    };

    setItems((current) => [newItem, ...current]);
    setMonth(startOfMonth(parseISODate(dateISO)));
    setSelectedISO(dateISO);
    setModalOpen(false);
    setAnnouncement(`${newItem.title} added to ${formatFullDate(dateISO)} as a ${status}.`);
  };

  const changeMonth = (delta: number) => {
    setMonth((current) => addMonths(current, delta));
    setSelectedISO(null);
  };

  const goToToday = () => {
    setMonth(startOfMonth(new Date()));
    setSelectedISO(todayISO);
  };

  return (
    <Screen>
      <PageHeader
        eyebrow="Plan"
        title="Content calendar"
        description="See the whole month, keep drafts moving and mark what is live. Tap a day to filter."
        actions={<PrimaryButton label="Add content" icon="add" onPress={openModal} />}
      />

      <View style={[styles.layout, isDesktop && styles.layoutDesktop]}>
        <Card padding="lg" style={styles.calendarCard}>
          <View style={styles.calendarHeader}>
            <View style={styles.monthCopy}>
              <AppText variant="h3">{formatMonthYear(month)}</AppText>
              <AppText variant="micro" tone="tertiary">
                {monthItems.length} planned · {drafts} draft{drafts === 1 ? '' : 's'} · {published} published
              </AppText>
            </View>
            <View style={styles.monthControls}>
              <Pressable
                onPress={() => changeMonth(-1)}
                accessibilityRole="button"
                accessibilityLabel="Previous month"
                style={styles.iconButton}
              >
                <Icon name="chevron-back" size={18} color={colors.textSecondary} />
              </Pressable>
              <Pressable
                onPress={goToToday}
                accessibilityRole="button"
                accessibilityLabel="Go to today"
                style={styles.todayButton}
              >
                <AppText variant="smallStrong" tone="secondary">
                  Today
                </AppText>
              </Pressable>
              <Pressable
                onPress={() => changeMonth(1)}
                accessibilityRole="button"
                accessibilityLabel="Next month"
                style={styles.iconButton}
              >
                <Icon name="chevron-forward" size={18} color={colors.textSecondary} />
              </Pressable>
            </View>
          </View>

          <CalendarMonth
            month={month}
            items={monthItems}
            selectedISO={selectedISO}
            onSelectDay={setSelectedISO}
          />

          <AppText variant="micro" tone="tertiary" style={styles.sampleNote}>
            Sample entries are loaded from a fixtures file for Stage 1 and live only in this session.
          </AppText>
        </Card>

        <View style={styles.agendaColumn}>
          <Card padding="none" style={styles.agendaCard}>
            <View style={styles.agendaHeader}>
              <View style={styles.agendaTitle}>
                <AppText variant="h4">
                  {selectedISO ? formatLongDate(selectedISO) : formatMonthYear(month)}
                </AppText>
                <AppText variant="micro" tone="tertiary">
                  {selectedISO
                    ? `${agendaItems.length} item${agendaItems.length === 1 ? '' : 's'} on this day`
                    : `${agendaItems.length} item${agendaItems.length === 1 ? '' : 's'} this month`}
                </AppText>
              </View>
              {selectedISO ? (
                <Pressable
                  onPress={() => setSelectedISO(null)}
                  accessibilityRole="button"
                  accessibilityLabel="Clear the day filter"
                  style={styles.clearFilter}
                >
                  <Icon name="close" size={14} color={colors.textTertiary} />
                  <AppText variant="micro" tone="tertiary">
                    All days
                  </AppText>
                </Pressable>
              ) : null}
            </View>

            {agendaItems.length === 0 ? (
              <View style={styles.agendaEmpty}>
                <EmptyState
                  icon="calendar-outline"
                  title={selectedISO ? 'Nothing planned for this day' : 'This month is a blank page'}
                  description={
                    selectedISO
                      ? 'Add a post for this date, or clear the filter to see the month.'
                      : 'Start with one post. The calendar fills up faster than you think.'
                  }
                  compact
                  action={<PrimaryButton label="Add content" size="sm" variant="secondary" onPress={openModal} />}
                />
              </View>
            ) : (
              agendaItems.map((item) => (
                <View key={item.id} style={styles.agendaRow}>
                  <View style={styles.platformTile}>
                    <Icon name={PLATFORM_ICON[item.platform]} size={17} color={colors.textSecondary} />
                  </View>
                  <View style={styles.agendaCopy}>
                    <AppText variant="smallStrong" numberOfLines={2}>
                      {item.title}
                    </AppText>
                    <View style={styles.agendaMeta}>
                      <AppText variant="micro" tone="tertiary">
                        {PLATFORM_LABEL[item.platform]} · {item.format}
                      </AppText>
                      <AppText variant="micro" tone="tertiary">
                        {formatFullDate(item.date)}
                      </AppText>
                    </View>
                  </View>
                  <StatusBadge status={item.status} />
                </View>
              ))
            )}
          </Card>
        </View>
      </View>

      <View aria-live="polite" accessibilityLiveRegion="polite">
        {announcement ? (
          <View style={styles.announcement}>
            <Icon name="checkmark-circle" size={15} color={colors.success} />
            <AppText variant="small" tone="secondary">
              {announcement}
            </AppText>
          </View>
        ) : null}
      </View>

      <ModalSheet
        visible={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add content"
        description="A title, a platform and a date. That is enough to hold the idea."
        footer={
          <PrimaryButton
            label="Save to calendar"
            icon="checkmark"
            onPress={saveItem}
            fullWidth
            size="lg"
          />
        }
      >
        <InputField
          label="Post title"
          required
          maxLength={90}
          placeholder="Example: Reel — first sourdough loaf"
          value={title}
          onChangeText={(value) => {
            setTitle(value);
            if (errors.title) setErrors((current) => ({ ...current, title: undefined }));
          }}
          error={errors.title}
        />

        <OptionChips
          label="Platform"
          required
          options={PLATFORMS}
          value={platform}
          onChange={(value) => {
            setPlatform(value);
            if (errors.platform) setErrors((current) => ({ ...current, platform: undefined }));
          }}
          error={errors.platform}
        />

        <FormRow>
          <FormField>
            <SelectField
              label="Status"
              required
              options={STATUS_OPTIONS}
              value={status}
              onChange={setStatus}
            />
          </FormField>
          <FormField>
            <View style={styles.dateField}>
              <AppText variant="smallStrong">Date</AppText>
              <View style={styles.stepper}>
                <Pressable
                  onPress={() => shiftDate(-1)}
                  accessibilityRole="button"
                  accessibilityLabel="Previous day"
                  style={styles.stepButton}
                >
                  <Icon name="chevron-back" size={16} color={colors.textSecondary} />
                </Pressable>
                <View style={styles.stepValue}>
                  <AppText variant="smallStrong" numberOfLines={1}>
                    {formatFullDate(dateISO)}
                  </AppText>
                </View>
                <Pressable
                  onPress={() => shiftDate(1)}
                  accessibilityRole="button"
                  accessibilityLabel="Next day"
                  style={styles.stepButton}
                >
                  <Icon name="chevron-forward" size={16} color={colors.textSecondary} />
                </Pressable>
              </View>
            </View>
          </FormField>
        </FormRow>
      </ModalSheet>
    </Screen>
  );
}

const styles = StyleSheet.create({
  layout: {
    gap: spacing.xl,
  },
  layoutDesktop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.xxl,
  },
  calendarCard: {
    flex: 1.55,
    minWidth: 0,
    gap: spacing.lg,
  },
  calendarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    flexWrap: 'wrap',
  },
  monthCopy: {
    gap: 2,
  },
  monthControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceRaised,
  },
  todayButton: {
    minHeight: 44,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceRaised,
  },
  sampleNote: {
    marginTop: spacing.xs,
  },
  agendaColumn: {
    flex: 1,
    minWidth: 0,
  },
  agendaCard: {
    overflow: 'hidden',
  },
  agendaHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  agendaTitle: {
    gap: 2,
    flex: 1,
  },
  clearFilter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minHeight: 44,
    paddingHorizontal: spacing.xs,
  },
  agendaEmpty: {
    padding: spacing.lg,
  },
  agendaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  platformTile: {
    width: 34,
    height: 34,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.border,
  },
  agendaCopy: {
    flex: 1,
    gap: 3,
    minWidth: 0,
  },
  agendaMeta: {
    gap: 1,
  },
  announcement: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.lg,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.successSoft,
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.28)',
  },
  dateField: {
    gap: spacing.sm,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceRaised,
    minHeight: 48,
    overflow: 'hidden',
  },
  stepButton: {
    width: 44,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepValue: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 4,
  },
});
