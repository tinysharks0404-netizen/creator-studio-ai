import { InputField } from '@/components/InputField';
import { OptionChips } from '@/components/OptionChips';
import { PrimaryButton } from '@/components/PrimaryButton';
import { SelectField } from '@/components/SelectField';
import { FormField, FormRow, SubmitRow, ToolPage } from '@/components/ToolPage';
import { LANGUAGES, PLATFORM_LABEL, PLATFORMS, TONES } from '@/constants/Features';
import { useFormState } from '@/hooks/useFormState';
import type { LanguageId, PlatformId, ToneId } from '@/types';

export default function CaptionScreen() {
  const { values, errors, submitted, setValue, submit, clearSubmitted } = useFormState({
    platform: undefined as PlatformId | undefined,
    language: 'english' as LanguageId,
    tone: 'friendly' as ToneId,
    topic: '',
  });

  const handleGenerate = () => {
    submit((current) => {
      const next: Partial<Record<keyof typeof current, string>> = {};
      if (!current.platform) next.platform = 'Choose where this post will be published.';
      if (current.topic.trim().length < 6) next.topic = 'Describe the post in at least 6 characters.';
      return next;
    });
  };

  const summary = submitted
    ? [
        {
          label: 'Platform',
          value: submitted.platform ? PLATFORM_LABEL[submitted.platform] : 'Not set',
        },
        { label: 'Language', value: LANGUAGES.find((item) => item.value === submitted.language)?.label ?? '—' },
        { label: 'Tone', value: TONES.find((item) => item.value === submitted.tone)?.label ?? '—' },
        { label: 'Topic', value: submitted.topic.trim() },
      ]
    : null;

  return (
    <ToolPage
      eyebrow="AI tools · Caption"
      title="Write a caption worth the first three seconds."
      description="Pick the platform, language and tone, then describe the moment. The brief is captured today; copy generation goes live in Stage 2."
      icon="chatbubble-ellipses-outline"
      resultLabel="Your caption"
      form={
        <>
          <OptionChips
            label="Platform"
            required
            options={PLATFORMS}
            value={values.platform}
            onChange={(platform) => setValue('platform', platform)}
            error={errors.platform}
            helper="The caption length and hashtag style will follow this choice."
          />

          <FormRow>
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
            <FormField>
              <SelectField
                label="Tone"
                required
                options={TONES}
                value={values.tone}
                onChange={(tone) => setValue('tone', tone)}
                error={errors.tone}
              />
            </FormField>
          </FormRow>

          <InputField
            label="What is the post about?"
            required
            multiline
            maxLength={180}
            placeholder="Example: a monsoon baking reel for home bakers trying their first loaf"
            helper="Name the moment, the audience and the one idea. No need to write the caption here."
            value={values.topic}
            onChangeText={(topic) => setValue('topic', topic)}
            error={errors.topic}
          />

          <SubmitRow hint="No AI call is made in Stage 1. Nothing leaves this device.">
            <PrimaryButton label="Generate caption" icon="sparkles" onPress={handleGenerate} />
          </SubmitRow>
        </>
      }
      result={{
        emptyTitle: 'Your caption brief starts here',
        emptyDescription:
          'Choose a platform, language and tone, then describe the post. This panel shows exactly what Stage 2 will receive.',
        resultTitle: 'Caption brief ready',
        note: 'Stage 2 will turn this brief into a caption. Nothing has been generated or invented in this stage.',
        summary,
        onEdit: clearSubmitted,
      }}
      tips={[
        'Name the moment, not the product — “first monsoon bake” beats “new cake”.',
        'One idea per caption keeps the hook sharp and the CTA simple.',
        'Add the audience to the topic line so the tone has somewhere to land.',
      ]}
    />
  );
}
