import React from 'react';
import { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo/metadata';
import OffersPageContent from '@/components/OffersPageContent';

export const metadata: Metadata = buildPageMetadata({
  title: 'Direct Stay Offers & Privileges | Aurum Luxury Collection - Dal View',
  description:
    'Explore direct booking privileges, Dal View romantic escapes, and seasonal family retreat packages at Aurum Luxury Collection by Stay Pattern - Dal View, Srinagar.',
  path: '/offers',
  keywords: [
    'Aurum Luxury Collection offers',
    'Srinagar luxury chalet deals',
    'Dal Lake hotel direct booking privileges',
    'Stay Pattern Kashmir offers',
  ],
  image: '/images/hero/aurum-hero-2-desktop.webp',
});

export default function OffersPage() {
  return <OffersPageContent />;
}
