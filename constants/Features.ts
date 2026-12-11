import type { Href } from 'expo-router';

import type { IconName } from '@/components/Icon';
import type {
  BusinessTypeId,
  ContentCategoryId,
  Feature,
  LanguageId,
  Plan,
  PlatformId,
  ReelDurationId,
  ToneId,
  ToolId,
} from '@/types';

export interface SelectOption<T extends string> {
  value: T;
  label: string;
  icon?: IconName;
}

export const TOOLS: {
  id: ToolId;
  title: string;
  shortTitle: string;
  description: string;
  href: Href;
  icon: IconName;
}[] = [
  {
    id: 'caption',
    title: 'Caption Generator',
    shortTitle: 'Captions',
    description: 'Write hooks and captions that fit each platform.',
    href: '/caption',
    icon: 'chatbubble-ellipses-outline',
  },
  {
    id: 'hashtags',
    title: 'Hashtag Generator',
    shortTitle: 'Hashtags',
    description: 'Build niche hashtag sets without the guesswork.',
    href: '/hashtags',
    icon: 'pricetags-outline',
  },
  {
    id: 'reel-script',
    title: 'Reel Script Generator',
    shortTitle: 'Reel scripts',
    description: 'Turn a topic into a timed, scene-by-scene script.',
    href: '/reel-script',
    icon: 'videocam-outline',
  },
  {
    id: 'business',
    title: 'Business Marketing',
    shortTitle: 'Ads',
    description: 'Create local ads for your product, offer and city.',
    href: '/business',
    icon: 'storefront-outline',
  },
];

export const FEATURES: Feature[] = [
  {
    id: 'tools',
    icon: 'color-wand-outline',
    title: 'Four focused AI tools',
    description:
      'Captions, hashtags, reel scripts and business ads — each with the right inputs for the job, not one vague prompt box.',
  },
  {
    id: 'languages',
    icon: 'language-outline',
    title: 'Write in your language',
    description:
      'English, Hindi, Hinglish, Marathi, Tamil, Telugu and Bengali, chosen per post instead of buried in settings.',
  },
  {
    id: 'calendar',
    icon: 'calendar-outline',
    title: 'A calendar that knows status',
    description:
      'Plan the month, then mark each post draft or published so nothing sits half-finished.',
  },
  {
    id: 'platforms',
    icon: 'layers-outline',
    title: 'Native to every platform',
    description:
      'Length, tone and hashtag style adapt to Instagram, YouTube, TikTok, LinkedIn, Facebook and X.',
  },
  {
    id: 'speed',
    icon: 'flash-outline',
    title: 'Built for a phone first',
    description:
      'Large touch targets, one-hand navigation and forms that keep what you typed. The desktop layout comes free.',
  },
  {
    id: 'privacy',
    icon: 'shield-checkmark-outline',
    title: 'Clear about what is live',
    description:
      'Stage 1 is the interface. No fake generations, no fake checkout — you can see exactly what is connected.',
  },
];

export const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    tagline: 'Try the studio',
    generations: '10 generations / month',
    features: [
      'All four AI tools',
      '2 languages',
      'Content calendar',
      'Draft and published status',
    ],
    highlighted: false,
    cta: 'Start free',
  },
  {
    id: 'starter',
    name: 'Starter',
    price: 99,
    tagline: 'For a consistent posting habit',
    generations: '100 generations / month',
    features: [
      'Everything in Free',
      'All 7 languages',
      'Unlimited calendar entries',
      'Caption + hashtag sets',
    ],
    highlighted: false,
    cta: 'Choose Starter',
  },
  {
    id: 'creator',
    name: 'Creator Pro',
    price: 199,
    tagline: 'For creators publishing weekly',
    generations: '400 generations / month',
    features: [
      'Everything in Starter',
      'Reel scripts with scene timing',
      'Tone presets per platform',
      'Priority generation queue',
    ],
    highlighted: true,
    cta: 'Choose Creator Pro',
  },
  {
    id: 'business',
    name: 'Business Pro',
    price: 499,
    tagline: 'For shops, clinics and studios',
    generations: '1,500 generations / month',
    features: [
      'Everything in Creator Pro',
      'Local ad copy for offers',
      'Brand voice notes',
      'Two team seats',
    ],
    highlighted: false,
    cta: 'Choose Business Pro',
  },
];

export const SIDEBAR_LINKS: {
  label: string;
  href?: Href;
  icon: IconName;
  children?: { label: string; href: Href; icon: IconName }[];
}[] = [
  { label: 'Dashboard', href: '/dashboard', icon: 'grid-outline' },
  {
    label: 'AI Tools',
    icon: 'sparkles-outline',
    children: TOOLS.map((tool) => ({
      label: tool.shortTitle,
      href: tool.href,
      icon: tool.icon,
    })),
  },
  { label: 'Content Calendar', href: '/calendar', icon: 'calendar-outline' },
  { label: 'Pricing', href: '/pricing', icon: 'pricetag-outline' },
  { label: 'Settings', href: '/profile', icon: 'settings-outline' },
];

export const PLATFORMS: SelectOption<PlatformId>[] = [
  { value: 'instagram', label: 'Instagram', icon: 'logo-instagram' },
  { value: 'youtube', label: 'YouTube', icon: 'logo-youtube' },
  { value: 'tiktok', label: 'TikTok', icon: 'logo-tiktok' },
  { value: 'facebook', label: 'Facebook', icon: 'logo-facebook' },
  { value: 'linkedin', label: 'LinkedIn', icon: 'logo-linkedin' },
  { value: 'x', label: 'X', icon: 'logo-x' },
];

export const LANGUAGES: SelectOption<LanguageId>[] = [
  { value: 'english', label: 'English' },
  { value: 'hindi', label: 'Hindi' },
  { value: 'hinglish', label: 'Hinglish' },
  { value: 'marathi', label: 'Marathi' },
  { value: 'tamil', label: 'Tamil' },
  { value: 'telugu', label: 'Telugu' },
  { value: 'bengali', label: 'Bengali' },
];

export const TONES: SelectOption<ToneId>[] = [
  { value: 'friendly', label: 'Friendly' },
  { value: 'professional', label: 'Professional' },
  { value: 'witty', label: 'Witty' },
  { value: 'bold', label: 'Bold' },
  { value: 'inspirational', label: 'Inspirational' },
];

export const REEL_DURATIONS: SelectOption<ReelDurationId>[] = [
  { value: '15s', label: '15 seconds' },
  { value: '30s', label: '30 seconds' },
  { value: '60s', label: '60 seconds' },
  { value: '90s', label: '90 seconds' },
];

export const CATEGORIES: SelectOption<ContentCategoryId>[] = [
  { value: 'education', label: 'Education' },
  { value: 'tech', label: 'Tech' },
  { value: 'lifestyle', label: 'Lifestyle' },
  { value: 'business', label: 'Business' },
  { value: 'entertainment', label: 'Entertainment' },
  { value: 'food', label: 'Food' },
];

export const BUSINESS_TYPES: SelectOption<BusinessTypeId>[] = [
  { value: 'retail', label: 'Retail store' },
  { value: 'restaurant', label: 'Restaurant or café' },
  { value: 'salon', label: 'Salon or spa' },
  { value: 'coaching', label: 'Coaching or classes' },
  { value: 'clinic', label: 'Clinic' },
  { value: 'online', label: 'Online business' },
];

export const PLATFORM_LABEL: Record<PlatformId, string> = PLATFORMS.reduce(
  (acc, platform) => ({ ...acc, [platform.value]: platform.label }),
  {} as Record<PlatformId, string>
);

export const PLATFORM_ICON: Record<PlatformId, IconName> = PLATFORMS.reduce(
  (acc, platform) => ({ ...acc, [platform.value]: platform.icon ?? 'globe-outline' }),
  {} as Record<PlatformId, IconName>
);

export const LANGUAGE_LABEL: Record<LanguageId, string> = LANGUAGES.reduce(
  (acc, language) => ({ ...acc, [language.value]: language.label }),
  {} as Record<LanguageId, string>
);
