/**
 * Stage 1 demo data — clearly labelled sample content.
 * Replaced by Supabase once Stage 2 is approved.
 */

import type { ContentItem, StudioProfile, UsageSummary } from '@/types';

const today = new Date();
const year = today.getFullYear();
const month = today.getMonth();
const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`;
const daysInMonth = new Date(year, month + 1, 0).getDate();

function dayOfMonth(day: number): string {
  return `${monthKey}-${String(Math.min(day, daysInMonth)).padStart(2, '0')}`;
}

export const demoProfile: StudioProfile = {
  name: 'Aarav Mehta',
  handle: '@aaravcreates',
  initials: 'AM',
  email: 'aarav@example.com',
  planId: 'starter',
  planName: 'Starter',
  niche: 'Home baking & food styling',
  language: 'hinglish',
};

export const demoUsage: UsageSummary = {
  used: 12,
  limit: 30,
  label: 'Generations this month',
  resetsOn: new Intl.DateTimeFormat('en-IN', { month: 'short', day: 'numeric' }).format(
    new Date(year, month + 1, 1)
  ),
};

export const demoContent: ContentItem[] = [
  {
    id: 'demo-1',
    title: '3 caption hooks for a Monday launch',
    platform: 'instagram',
    format: 'Reel',
    status: 'published',
    date: dayOfMonth(3),
  },
  {
    id: 'demo-2',
    title: 'Behind the scenes: my home studio',
    platform: 'youtube',
    format: 'Short',
    status: 'draft',
    date: dayOfMonth(7),
  },
  {
    id: 'demo-3',
    title: 'Hashtag set for home bakers in India',
    platform: 'instagram',
    format: 'Carousel',
    status: 'published',
    date: dayOfMonth(12),
  },
  {
    id: 'demo-4',
    title: '5 editing tools I use on Android',
    platform: 'youtube',
    format: 'Short',
    status: 'draft',
    date: dayOfMonth(18),
  },
  {
    id: 'demo-5',
    title: 'Festive hamper teaser for the weekend',
    platform: 'facebook',
    format: 'Image',
    status: 'published',
    date: dayOfMonth(24),
  },
  {
    id: 'demo-6',
    title: 'Client story: 90 days of consistent posting',
    platform: 'linkedin',
    format: 'Text post',
    status: 'draft',
    date: dayOfMonth(26),
  },
];

export const recentContent = [...demoContent]
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 4);
