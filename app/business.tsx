import { InputField } from '@/components/InputField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { SelectField } from '@/components/SelectField';
import { FormField, FormRow, SubmitRow, ToolPage } from '@/components/ToolPage';
import { BUSINESS_TYPES, LANGUAGES } from '@/constants/Features';
import { useFormState } from '@/hooks/useFormState';
import type { BusinessTypeId, LanguageId } from '@/types';

export default function BusinessScreen() {
  const { values, errors, submitted, setValue, submit, clearSubmitted } = useFormState({
    businessType: undefined as BusinessTypeId | undefined,
    productName: '',
    offer: '',
    language: 'english' as LanguageId,
  });

  const handleGenerate = () => {
    submit((current) => {
      const next: Partial<Record<keyof typeof current, string>> = {};
      if (!current.businessType) next.businessType = 'Choose the type of business.';
      if (current.productName.trim().length < 2) next.productName = 'Add the product or service name.';
      if (current.offer.trim().length < 10) next.offer = 'Describe the offer in at least 10 characters.';
      return next;
    });
  };

  const summary = submitted
    ? [
        {
          label: 'Business',
          value: BUSINESS_TYPES.find((item) => item.value === submitted.businessType)?.label ?? '—',
        },
        { label: 'Product', value: submitted.productName.trim() },
        { label: 'Offer', value: submitted.offer.trim() },
        { label: 'Language', value: LANGUAGES.find((item) => item.value === submitted.language)?.label ?? '—' },
      ]
    : null;

  return (
    <ToolPage
      eyebrow="AI tools · Business marketing"
      title="An ad for the shop down the street."
      description="Name the business, the product and the offer. Local ad copy, clear calls to action and the right language are planned for Stage 2."
      icon="storefront-outline"
      resultLabel="Your advertisement"
      form={
        <>
          <SelectField
            label="Business type"
            required
            options={BUSINESS_TYPES}
            value={values.businessType}
            onChange={(businessType) => setValue('businessType', businessType)}
            error={errors.businessType}
            helper="A café and a coaching centre need different openings."
          />

          <FormRow>
            <FormField>
              <InputField
                label="Product or service"
                required
                maxLength={70}
                placeholder="Example: 7-day sourdough workshop"
                value={values.productName}
                onChangeText={(productName) => setValue('productName', productName)}
                error={errors.productName}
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
            label="Offer details"
            required
            multiline
            maxLength={240}
            placeholder="Example: first 20 sign-ups get the starter kit free. Weekend batches in Kothrud."
            helper="Include the price, deadline or location if the ad should mention it."
            value={values.offer}
            onChangeText={(offer) => setValue('offer', offer)}
            error={errors.offer}
          />

          <SubmitRow hint="Stage 1 captures the brief. No advertisement copy is generated.">
            <PrimaryButton label="Generate advertisement" icon="sparkles" onPress={handleGenerate} />
          </SubmitRow>
        </>
      }
      result={{
        emptyTitle: 'Your ad brief starts here',
        emptyDescription:
          'Fill in the business, product and offer. Stage 2 will use this brief to write the advertisement.',
        resultTitle: 'Advertisement brief ready',
        note: 'Stage 2 will write the ad, headline and call to action. Nothing has been generated in this stage.',
        summary,
        onEdit: clearSubmitted,
      }}
      tips={[
        'Lead with the offer, not the brand name — people scroll for value.',
        'One deadline and one action per ad. Two of each cancel out.',
        'Mention the area for local reach: “Kothrud” earns attention faster than “Pune”.',
      ]}
    />
  );
}
