import React from 'react';
import { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { KEYWORD_MAP } from '@/data/seo/keywordMap';
import HomePageClient from '@/components/HomePageClient';

export const metadata: Metadata = buildPageMetadata({
  title: 'Aurum Luxury Collection by Stay Pattern - Dal View | Luxury Hotel in Srinagar',
  description:
    'Experience refined luxury in close proximity to Dal Lake Boulevard Road, Srinagar. Handcrafted timber cottages, panoramic Dal View chalets, dining, and warm Kashmir hospitality.',
  path: '/',
  keywords: KEYWORD_MAP.home.secondaryKeywords,
  image: '/images/hero/aurum-luxury-collection-dal-lake-srinagar.webp',
});

export default function HomePage() {
  return <HomePageClient />;
}
