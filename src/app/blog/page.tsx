import React from 'react';
import { Metadata } from 'next';
import BlogPageContent from '@/components/BlogPageContent';
import JsonLd from '@/components/JsonLd';
import { BLOG_POSTS } from '@/data/blog';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { KEYWORD_MAP } from '@/data/seo/keywordMap';
import { SITE_URL } from '@/lib/seo/canonical';
import { HOTEL_INFO } from '@/data/hotelInfo';

export const metadata: Metadata = buildPageMetadata({
  title: 'The Aurum Travel Journal | Srinagar Guides, Kashmir Stories & Insider Notes',
  description:
    'Read curated Srinagar travel guides from The Aurum Luxury Collection: Dal Lake Shikara itineraries, Mughal garden loops, Kashmiri Wazwan traditions, and Dal Lake Boulevard Road chalet stories.',
  path: '/blog',
  keywords: KEYWORD_MAP.blog?.secondaryKeywords || [
    'Srinagar travel blog',
    'Dal Lake Shikara guide',
    'Kashmiri Wazwan guide',
    'The Aurum Luxury Collection journal',
    'places to visit near Dal Lake Boulevard Road Srinagar',
  ],
  image: '/images/hero/aurum-blog-hero-desktop.webp',
});

export default function BlogPage() {
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${HOTEL_INFO.name} Travel Journal`,
    description:
      'Editorial travel stories, seasonal Kashmir guides, and heritage hospitality insights from Dal Lake Boulevard Road, Srinagar.',
    url: `${SITE_URL}/blog`,
    publisher: {
      '@type': 'Organization',
      name: HOTEL_INFO.fullName,
      url: SITE_URL,
    },
    blogPost: BLOG_POSTS.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      url: `${SITE_URL}/blog/${post.slug}`,
      image: `${SITE_URL}${post.image}`,
      author: {
        '@type': 'Organization',
        name: post.author.name,
      },
    })),
  };

  return (
    <>
      <JsonLd type="Custom" data={blogSchema} />
      <BlogPageContent />
    </>
  );
}
