import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogArticleContent from '@/components/BlogArticleContent';
import JsonLd from '@/components/JsonLd';
import { BLOG_POSTS, getBlogPostBySlug } from '@/data/blog';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { SITE_URL } from '@/lib/seo/canonical';
import { HOTEL_INFO } from '@/data/hotelInfo';

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug);
  if (!post) {
    return buildPageMetadata({
      title: 'Article Not Found | The Aurum Journal',
      description: 'Explore Srinagar travel guides and stories from The Aurum Luxury Collection.',
      path: '/blog',
    });
  }

  return buildPageMetadata({
    title: `${post.title} | The Aurum Journal Srinagar`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    keywords: post.tags,
    image: post.image,
  });
}

export default function BlogArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: [`${SITE_URL}${post.image}`],
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blog/${post.slug}`,
    },
    author: {
      '@type': 'Organization',
      name: post.author.name,
    },
    publisher: {
      '@type': 'Organization',
      name: HOTEL_INFO.fullName,
      url: SITE_URL,
    },
  };

  return (
    <>
      <JsonLd type="Custom" data={articleSchema} />
      <BlogArticleContent post={post} />
    </>
  );
}
