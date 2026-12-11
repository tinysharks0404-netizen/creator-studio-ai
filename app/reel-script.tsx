import { InputField } from '@/components/InputField';
import { OptionChips } from '@/components/OptionChips';
import { PrimaryButton } from '@/components/PrimaryButton';
import { SelectField } from '@/components/SelectField';
import { FormField, FormRow, SubmitRow, ToolPage } from '@/components/ToolPage';
import { CATEGORIES, LANGUAGES, REEL_DURATIONS } from '@/constants/Features';
import { useFormState } from '@/hooks/useFormState';
import type { ContentCategoryId, LanguageId, ReelDurationId } from '@/types';

export default function ReelScriptScreen() {
  const { values, errors, submitted, setValue, submit, clearSubmitted } = useFormState({
    duration: '30s' as ReelDurationId,
    language: 'english' as LanguageId,
    category: undefined as ContentCategoryId | undefined,
    topic: '',
  });

  const handleGenerate = () => {
    submit((current) => {
      const next: Partial<Record<keyof typeof current, string>> = {};
      if (!current.category) next.category = 'Choose a content category.';
      if (current.topic.trim().length < 6) next.topic = 'Describe the reel in at least 6 characters.';
      return next;
    });
  };

  const summary = submitted
    ? [
        {
          label: 'Duration',
          value: REEL_DURATIONS.find((item) => item.value === submitted.duration)?.label ?? '—',
        },
        { label: 'Language', value: LANGUAGES.find((item) => item.value === submitted.language)?.label ?? '—' },
        {
          label: 'Category',
          value: CATEGORIES.find((item) => item.value === submitted.category)?.label ?? '—',
        },
        { label: 'Topic', value: submitted.topic.trim() },
        {
          label: 'Beats',
          value: submitted.duration === '15s' ? '4 beats' : submitted.duration === '30s' ? '5 beats' : submitted.duration === '60s' ? '7 beats' : '9 beats',
        },
      ]
    : null;

  return (
    <ToolPage
      eyebrow="AI tools · Reel script"
      title="A script with timing, not a wall of text."
      description="Choose the duration first so every beat fits the seconds you actually have. The brief is ready now; scene-by-scene writing arrives in Stage 2."
      icon="videocam-outline"
      resultLabel="Your script"
      form={
        <>
          <OptionChips
            label="Video duration"
            required
            options={REEL_DURATIONS}
            value={values.duration}
            onChange={(duration) => setValue('duration', duration)}
            error={errors.duration}
            helper="Shorter reels need fewer beats, not faster talking."
          />

          <FormRow>
            <FormField>
              <SelectField
                label="Content category"
                required
                options={CATEGORIES}
                value={values.category}
                onChange={(category) => setValue('category', category)}
                error={errors.category}
              />
            </FormField>
            <FormField>
              <SelectField
                label="Language"
                required
                options={LANGUAGES}
                value={values.language}
                onChange={(language) => setValue('language', language)}
                error={errors.language}
              />
            </FormField>
          </FormRow>

          <InputField
            label="What is the reel about?"
            required
            multiline
            maxLength={220}
            placeholder="Example: three signs your sourdough starter is ready, shown in one continuous shot"
            helper="Describe the payoff first, then how you would show it."
            value={values.topic}
            onChangeText={(topic) => setValue('topic', topic)}
            error={errors.topic}
          />

          <SubmitRow hint="Scene timing is planned in Stage 2. No script text is invented here.">
            <PrimaryButton label="Generate script" icon="sparkles" onPress={handleGenerate} />
          </SubmitRow>
        </>
      }
      result={{
        emptyTitle: 'Your script brief starts here',
        emptyDescription:
          'Pick a duration, category and language, then describe the reel. The brief is what Stage 2 will write from.',
        resultTitle: 'Script brief ready',
        note: 'Stage 2 will write the hook, scenes and on-screen text for this duration. Nothing has been generated yet.',
        summary,
        onEdit: clearSubmitted,
      }}
      tips={[
        'Write the last three seconds first — the payoff decides the hook.',
        'One shot per beat: if it needs two cuts, it is two beats.',
        'Say the on-screen text out loud; if it sounds odd, cut it.',
      ]}
    />
  );
}
