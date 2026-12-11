import { InputField } from '@/components/InputField';
import { OptionChips } from '@/components/OptionChips';
import { PrimaryButton } from '@/components/PrimaryButton';
import { FormField, FormRow, SubmitRow, ToolPage } from '@/components/ToolPage';
import { PLATFORM_LABEL, PLATFORMS } from '@/constants/Features';
import { useFormState } from '@/hooks/useFormState';
import type { PlatformId } from '@/types';

export default function HashtagsScreen() {
  const { values, errors, submitted, setValue, submit, clearSubmitted } = useFormState({
    niche: '',
    platform: undefined as PlatformId | undefined,
    seed: '',
    location: '',
  });

  const handleGenerate = () => {
    submit((current) => {
      const next: Partial<Record<keyof typeof current, string>> = {};
      if (current.niche.trim().length < 4) next.niche = 'Describe the niche in at least 4 characters.';
      if (!current.platform) next.platform = 'Choose where these hashtags will be used.';
      return next;
    });
  };

  const summary = submitted
    ? [
        { label: 'Niche', value: submitted.niche.trim() },
        {
          label: 'Platform',
          value: submitted.platform ? PLATFORM_LABEL[submitted.platform] : 'Not set',
        },
        ...(submitted.seed.trim() ? [{ label: 'Seed keyword', value: submitted.seed.trim() }] : []),
        ...(submitted.location.trim() ? [{ label: 'Location', value: submitted.location.trim() }] : []),
        { label: 'Set size', value: '30 tags (planned for Stage 2)' },
      ]
    : null;

  return (
    <ToolPage
      eyebrow="AI tools · Hashtags"
      title="Hashtags that match the niche, not the trend."
      description="Tell the studio what you post about and where. Stage 1 captures the brief without inventing tags that might not fit."
      icon="pricetags-outline"
      resultLabel="Your hashtag set"
      form={
        <>
          <InputField
            label="Your niche"
            required
            multiline
            maxLength={80}
            placeholder="Example: home baking for beginners in Pune"
            helper="Be specific: audience, place and subject help more than a broad category."
            value={values.niche}
            onChangeText={(niche) => setValue('niche', niche)}
            error={errors.niche}
          />

          <OptionChips
            label="Platform"
            required
            options={PLATFORMS}
            value={values.platform}
            onChange={(platform) => setValue('platform', platform)}
            error={errors.platform}
            helper="Instagram and TikTok reward different set sizes to a LinkedIn post."
          />

          <FormRow>
            <FormField>
              <InputField
                label="Seed keyword"
                optional
                maxLength={40}
                placeholder="Example: sourdough"
                helper="Anchors the set once generation is live."
                value={values.seed}
                onChangeText={(seed) => setValue('seed', seed)}
              />
            </FormField>
            <FormField>
              <InputField
                label="Location"
                optional
                maxLength={40}
                placeholder="Example: Pune"
                helper="Useful for local reach and business posts."
                value={values.location}
                onChangeText={(location) => setValue('location', location)}
              />
            </FormField>
          </FormRow>

          <SubmitRow hint="No hashtags are generated or invented in Stage 1.">
            <PrimaryButton label="Generate hashtags" icon="sparkles" onPress={handleGenerate} />
          </SubmitRow>
        </>
      }
      result={{
        emptyTitle: 'Your hashtag brief starts here',
        emptyDescription:
          'Add the niche and platform. The result panel will hold the hashtag set once Stage 2 connects generation.',
        resultTitle: 'Hashtag brief ready',
        note: 'Stage 2 will build and group the tags. No hashtags are generated or invented in this stage.',
        summary,
        onEdit: clearSubmitted,
      }}
      tips={[
        'Niche beats volume: 10 precise tags outperform 30 generic ones.',
        'Mix three layers — subject, audience and place.',
        'Re-read the set for banned or unrelated tags before posting.',
      ]}
    />
  );
}
