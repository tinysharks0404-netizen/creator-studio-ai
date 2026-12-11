import type { IconName } from '@/components/Icon';

export type PlatformId =
  | 'instagram'
  | 'youtube'
  | 'tiktok'
  | 'facebook'
  | 'linkedin'
  | 'x';

export type LanguageId =
  | 'english'
  | 'hindi'
  | 'hinglish'
  | 'marathi'
  | 'tamil'
  | 'telugu'
  | 'bengali';

export type ToneId = 'friendly' | 'professional' | 'witty' | 'bold' | 'inspirational';

export type ReelDurationId = '15s' | '30s' | '60s' | '90s';

export type ContentCategoryId =
  | 'education'
  | 'tech'
  | 'lifestyle'
  | 'business'
  | 'entertainment'
  | 'food';

export type BusinessTypeId =
  | 'retail'
  | 'restaurant'
  | 'salon'
  | 'coaching'
  | 'clinic'
  | 'online';

export type ContentStatus = 'draft' | 'published';

export type ToolId = 'caption' | 'hashtags' | 'reel-script' | 'business';

export type PlanId = 'free' | 'starter' | 'creator' | 'business';

export interface ContentItem {
  id: string;
  title: string;
  platform: PlatformId;
  format: string;
  status: ContentStatus;
  /** ISO date, yyyy-mm-dd */
  date: string;
}

export interface UsageSummary {
  used: number;
  limit: number;
  label: string;
  resetsOn: string;
}

export interface StudioProfile {
  name: string;
  handle: string;
  initials: string;
  email: string;
  planId: PlanId;
  planName: string;
  niche: string;
  language: LanguageId;
}

export interface Feature {
  id: string;
  icon: IconName;
  title: string;
  description: string;
}

export interface Plan {
  id: PlanId;
  name: string;
  price: number;
  tagline: string;
  generations: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}
