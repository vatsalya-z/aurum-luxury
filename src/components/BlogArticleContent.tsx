'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  CheckCircle2,
  MapPin,
  Users,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { BlogPost, BLOG_POSTS } from '@/data/blog';
import { ROOMS } from '@/data/rooms';
import { HOTEL_INFO } from '@/data/hotelInfo';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import CTASection from '@/components/CTASection';
import FadeIn from '@/components/animations/FadeIn';
import { useBooking } from '@/components/ClientLayout';

interface BlogArticleContentProps {
  post: BlogPost;
}

export default function BlogArticleContent({ post }: BlogArticleContentProps) {
  const { openBooking } = useBooking();

  const breadcrumbs = [
    { name: 'Home', url: 'https://www.aurumluxurycollection.com' },
    { name: 'Journal', url: 'https://www.aurumluxurycollection.com/blog' },
    { name: post.title, url: `https://www.aurumluxurycollection.com/blog/${post.slug}` },
  ];

  const relatedRoom = ROOMS.find((r) => r.slug === post.relatedRoomSlug) || ROOMS[0];
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  const waUrl = `https://wa.me/${HOTEL_INFO.contact.whatsapp}?text=${encodeURIComponent(
    `Hello, I read "${post.title}" on The Aurum Journal and would like assistance planning my stay in Srinagar.`
  )}`;

  return (
    <article className="blog-article-page">
      {/* ========================================================
          ARTICLE HERO HEADER
          ======================================================== */}
      <header className="blog-article-hero">
        <div className="wrap blog-article-hero-wrap">
          <div className="blog-article-nav-row">
            <Link href="/blog" className="blog-back-link">
              <ArrowLeft style={{ width: 15, height: 15 }} />
              <span>All Journal Stories</span>
            </Link>
            <Breadcrumbs items={breadcrumbs} />
          </div>

          <div className="blog-article-head-copy">
            <span className="blog-article-cat-pill">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="blog-article-subtitle">{post.subtitle}</p>

            <div className="blog-article-byline">
              <div className="blog-author-chip">
                <span className="blog-author-avatar" aria-hidden="true">
                  A
                </span>
                <div>
                  <strong>{post.author.name}</strong>
                  <span>{post.author.role}</span>
                </div>
              </div>

              <div className="blog-article-stats">
                <span>{post.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>
                  <Clock style={{ width: 13, height: 13 }} /> {post.readTime}
                </span>
              </div>
            </div>
          </div>

          <div className="blog-article-cover">
            <Image
              src={post.image}
              alt={post.alt}
              width={1600}
              height={940}
              quality={78}
              priority
              sizes="(max-width: 1024px) 100vw, 1140px"
              className="blog-article-cover-img"
            />
          </div>
        </div>
      </header>

      {/* ========================================================
          ARTICLE CONTENT + CONCIERGE SIDEBAR
          ======================================================== */}
      <section className="blog-article-body-section">
        <div className="wrap">
          <div className="blog-article-layout">
            {/* Main Editorial Prose */}
            <div className="blog-article-prose">
              {post.highlights.length > 0 && (
                <div className="blog-takeaways-box">
                  <span className="blog-takeaways-eyebrow">Key Stay Highlights</span>
                  <ul>
                    {post.highlights.map((hl) => (
                      <li key={hl}>
                        <CheckCircle2 style={{ width: 15, height: 15 }} />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {post.sections.map((section) => (
                <section key={section.heading} className="blog-prose-section">
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                  {section.callout && (
                    <blockquote className="blog-prose-callout">
                      <p>{section.callout}</p>
                    </blockquote>
                  )}
                </section>
              ))}

              <div className="blog-tags-row">
                {post.tags.map((tag) => (
                  <span key={tag} className="blog-tag-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Sticky Editorial Residence & Concierge Sidebar */}
            <aside className="blog-article-sidebar" aria-label="Recommended Stay & Concierge">
              <div className="blog-sidebar-room-card">
                <span className="blog-sidebar-kicker">Recommended Suite</span>
                <div className="blog-sidebar-room-media">
                  <Image
                    src={relatedRoom.images[0]?.src || '/images/rooms/sunset-chalet-dal-view.webp'}
                    alt={relatedRoom.name}
                    width={640}
                    height={400}
                    quality={75}
                    loading="eager"
                    decoding="async"
                    className="blog-sidebar-room-img"
                  />
                </div>
                <h3>{relatedRoom.name}</h3>
                <div className="blog-sidebar-room-specs">
                  <span>
                    <Users style={{ width: 13, height: 13 }} /> Up to {relatedRoom.maxGuests} Guests
                  </span>
                  <span>
                    <MapPin style={{ width: 13, height: 13 }} /> {relatedRoom.view}
                  </span>
                </div>
                <p>{relatedRoom.shortDescription}</p>
                <div className="blog-sidebar-btns">
                  <button
                    type="button"
                    onClick={() => openBooking(relatedRoom.name)}
                    className="btn btn-gold btn-sm"
                  >
                    <Calendar style={{ width: 14, height: 14 }} />
                    <span>Reserve {relatedRoom.category}</span>
                  </button>
                  <Link href={`/rooms/${relatedRoom.slug}`} className="btn btn-outline-white btn-sm">
                    <span>View Suite Gallery</span>
                    <ArrowUpRight style={{ width: 14, height: 14 }} />
                  </Link>
                </div>
              </div>

              <div className="blog-sidebar-wa-card">
                <strong>Need a Custom Srinagar Itinerary?</strong>
                <p>
                  Message our Dal Lake Boulevard Road concierge directly on WhatsApp for cab pickups,
                  Shikara rides, paragliding slots, or best seasonal suite tariffs.
                </p>
                <div className="blog-sidebar-concierge-actions">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-wa btn-sm"
                  >
                    <FaWhatsapp style={{ width: 16, height: 16 }} />
                    <span>Message Travel Desk</span>
                  </a>
                  <a
                    href={HOTEL_INFO.urls.googleHotels}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-navy btn-sm"
                  >
                    <MapPin style={{ width: 14, height: 14 }} />
                    <span>Google Hotel Profile</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ========================================================
          CONTINUE READING — RELATED STORIES
          ======================================================== */}
      <section className="blog-related-section">
        <div className="wrap">
          <FadeIn direction="up">
            <div className="blog-related-head">
              <div>
                <span className="eyebrow eyebrow-wide">Continue Reading</span>
                <h2>
                  More from <span className="italic-serif text-gold">The Journal</span>
                </h2>
              </div>
              <Link href="/blog" className="btn btn-outline-navy btn-sm">
                <span>All Articles</span>
                <ArrowRight style={{ width: 14, height: 14 }} />
              </Link>
            </div>
          </FadeIn>

          <div className="blog-cards-grid blog-related-grid">
            {relatedPosts.map((rel, idx) => (
              <article key={rel.id} className="blog-card">
                <Link href={`/blog/${rel.slug}`} className="blog-card-media">
                  <Image
                    src={rel.image}
                    alt={rel.alt}
                    width={720}
                    height={450}
                    quality={75}
                    loading="eager"
                    decoding="async"
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="blog-card-img"
                  />
                  <div className="blog-card-scrim" aria-hidden="true" />
                  <div className="blog-card-top">
                    <span className="blog-card-cat">{rel.category}</span>
                    <span className="blog-card-num" aria-hidden="true">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                </Link>

                <div className="blog-card-body">
                  <div className="blog-card-copy">
                    <div className="blog-card-meta">
                      <span>{rel.publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span>{rel.readTime}</span>
                    </div>
                    <h3>
                      <Link href={`/blog/${rel.slug}`}>{rel.title}</Link>
                    </h3>
                    <p>{rel.excerpt}</p>
                  </div>

                  <div className="blog-card-actions">
                    <Link href={`/blog/${rel.slug}`} className="btn btn-outline-navy btn-sm">
                      <span>Read Article</span>
                      <ArrowRight style={{ width: 13, height: 13 }} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openBooking()}
                      className="btn btn-gold btn-sm"
                    >
                      <span>Book Stay</span>
                      <ArrowUpRight style={{ width: 13, height: 13 }} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection variant="blog" onOpenBooking={() => openBooking()} />
    </article>
  );
}
