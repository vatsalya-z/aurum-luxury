'use client';

import React, { useRef, useState } from 'react';
import Image, { getImageProps } from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  BookOpen,
  Clock,
  Calendar,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Search,
  Compass,
  Mountain,
  UtensilsCrossed,
  Home,
  MapPin,
  Navigation,
  Star,
} from 'lucide-react';
import {
  BLOG_POSTS,
  BLOG_CATEGORIES,
  HOTEL_NEARBY_ACTIVITIES,
  BlogCategory,
  NearbyActivityItem,
} from '@/data/blog';
import { HOTEL_INFO } from '@/data/hotelInfo';
import { INTERNAL_LINKS } from '@/data/seo/internalLinkMap';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQSection from '@/components/FAQSection';
import CTASection from '@/components/CTASection';
import FadeIn from '@/components/animations/FadeIn';
import { ScrollReveal, ScrollRevealItem } from '@/components/animations/ScrollReveal';
import WinterEnvironment from '@/components/animations/WinterEnvironment';
import { useBooking } from '@/components/ClientLayout';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { luxuryEase } from '@/components/animations/variants';

type ActivityZoneFilter = 'All Activities' | NearbyActivityItem['zone'];

const ACTIVITY_ZONES: ActivityZoneFilter[] = [
  'All Activities',
  'Zabarwan Adventure',
  'Lakes & Water',
  'Heritage & Gardens',
  'On-Site & Dal View',
  'Valley Excursions',
];

const DISCOVERY_MEDIA: Record<string, string> = {
  '/rooms': '/images/gallery/aurum-sunset-chalet-emerald-suite.webp',
  '/experiences': '/images/hero/aurum-experiences-hero-desktop.webp',
  '/facilities': '/images/facilities/royal-wazwan-trami-dining.webp',
  '/contact': '/images/facilities/front-desk-concierge.webp',
};

export default function BlogPageContent() {
  const { openBooking } = useBooking();
  const reducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);

  const [activeCategory, setActiveCategory] = useState<BlogCategory>('All Articles');
  const [activeZone, setActiveZone] = useState<ActivityZoneFilter>('All Activities');
  const [searchQuery, setSearchQuery] = useState('');

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroParallaxY = useTransform(heroScroll, [0, 1], [0, 22]);

  const breadcrumbs = [
    { name: 'Home', url: 'https://www.aurumluxurycollection.com' },
    { name: 'The Aurum Journal', url: 'https://www.aurumluxurycollection.com/blog' },
  ];

  const {
    props: { srcSet: desktopHeroSrcSet },
  } = getImageProps({
    alt: 'Open-air sunset terrace at The Aurum overlooking Dal Lake Boulevard Road pines, Dal Lake and golden twilight over Srinagar',
    width: 1920,
    height: 1080,
    sizes: '100vw',
    quality: 78,
    priority: true,
    src: '/images/hero/aurum-blog-hero-desktop.webp',
  });

  const {
    props: { srcSet: mobileHeroSrcSet, ...heroImgRest },
  } = getImageProps({
    alt: 'Sunrise and Dal Lake panorama framed from The Aurum chalet balcony in Srinagar',
    width: 900,
    height: 1125,
    sizes: '100vw',
    quality: 78,
    priority: true,
    src: '/images/hero/aurum-blog-hero-mobile.webp',
  });

  const featuredPost = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCat =
      activeCategory === 'All Articles' || post.category === activeCategory;
    if (!matchesCat) return false;
    if (!normalizedQuery) return true;
    return (
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.excerpt.toLowerCase().includes(normalizedQuery) ||
      post.category.toLowerCase().includes(normalizedQuery) ||
      post.tags.some((t) => t.toLowerCase().includes(normalizedQuery))
    );
  });

  const filteredActivities =
    activeZone === 'All Activities'
      ? HOTEL_NEARBY_ACTIVITIES
      : HOTEL_NEARBY_ACTIVITIES.filter((act) => act.zone === activeZone);

  const getCountForCat = (cat: BlogCategory) =>
    cat === 'All Articles'
      ? BLOG_POSTS.length
      : BLOG_POSTS.filter((p) => p.category === cat).length;

  const discoveryLinks = INTERNAL_LINKS['/blog'] || INTERNAL_LINKS['/experiences'] || [];

  return (
    <div className="blog-luxury-page">
      {/* ========================================================
          SECTION 01 — CINEMATIC SRINAGAR JOURNAL HERO
          ======================================================== */}
      <section ref={heroRef} className="page-hero page-hero--tall blog-hero-cinematic">
        <motion.div
          className="page-hero-media"
          style={{
            y: reducedMotion ? 0 : heroParallaxY,
            willChange: reducedMotion ? 'auto' : 'transform',
          }}
        >
          <picture className="page-hero-picture">
            <source media="(min-width: 769px)" srcSet={desktopHeroSrcSet} sizes="100vw" />
            <source media="(max-width: 768px)" srcSet={mobileHeroSrcSet} sizes="100vw" />
            <img
              {...heroImgRest}
              alt="Sunset terrace overlooking Srinagar city and Dal Lake from The Aurum Luxury Collection"
              className="page-hero-img page-hero-img--art blog-hero-zoom"
              style={heroImgRest.style}
            />
          </picture>
        </motion.div>

        <div className="page-hero-scrim blog-hero-scrim" aria-hidden="true" />
        <div className="page-hero-gold-edge" aria-hidden="true" />

        <WinterEnvironment intensity="subtle" fog={false} snowZIndex={3} />

        <div className="page-hero-inner blog-hero-content">
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: luxuryEase }}
          >
            <Breadcrumbs items={breadcrumbs} />
          </motion.div>

          <motion.div
            className="rooms-hero-loc-pill"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: luxuryEase }}
          >
            <BookOpen style={{ width: 13, height: 13 }} />
            <span>The Aurum Travel Journal · Dal Lake Boulevard Road, Srinagar</span>
          </motion.div>

          <motion.span
            className="eyebrow eyebrow-wide page-hero-eyebrow"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: luxuryEase }}
          >
            STORIES, ACTIVITIES &amp; LOCAL INSIGHTS
          </motion.span>

          <motion.h1
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: luxuryEase }}
          >
            Kashmir Through <span className="italic-serif text-gold">Our Eyes</span>
          </motion.h1>

          <motion.p
            className="page-hero-subtitle"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: luxuryEase }}
          >
            Every adventure, shikara dawn, Zabarwan ridge trek, golf fairway, Mughal terrace,
            and Wazwan ritual surrounding The Aurum Luxury Collection 10 minutes’ drive from Dal Lake.
          </motion.p>

          <motion.div
            className="rooms-hero-actions blog-hero-actions"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: luxuryEase }}
          >
            <a href="#nearby-activities" className="btn btn-gold">
              <span>Activities Around Hotel</span>
              <ArrowDown style={{ width: 15, height: 15 }} />
            </a>
            <button
              type="button"
              onClick={() => openBooking()}
              className="btn btn-line-white"
            >
              <Calendar style={{ width: 15, height: 15 }} />
              <span>Reserve Your Stay</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* ========================================================
          SECTION 02 — JOURNAL THEMES RIBBON
          ======================================================== */}
      <section className="exp-highlights-ribbon" aria-label="Editorial Pillars">
        <div className="wrap">
          <div className="exp-highlights-grid">
            <div className="exp-highlight-tile">
              <div className="exp-highlight-ico">
                <Compass style={{ width: 19, height: 19 }} />
              </div>
              <div>
                <span className="exp-highlight-kicker">Nearby Adventures</span>
                <strong>Paragliding, Golf &amp; Trails</strong>
                <p>Astanmarg, Royal Springs &amp; Dachigam</p>
              </div>
            </div>

            <div className="exp-highlight-tile">
              <div className="exp-highlight-ico">
                <Home style={{ width: 19, height: 19 }} />
              </div>
              <div>
                <span className="exp-highlight-kicker">Lakeside Water</span>
                <strong>Shikara &amp; Kayaking</strong>
                <p>Dal &amp; Nigeen Lake water sports</p>
              </div>
            </div>

            <div className="exp-highlight-tile">
              <div className="exp-highlight-ico">
                <UtensilsCrossed style={{ width: 19, height: 19 }} />
              </div>
              <div>
                <span className="exp-highlight-kicker">Heritage &amp; Dining</span>
                <strong>Wazwan, Temples &amp; Crafts</strong>
                <p>Pampore saffron &amp; Polo View</p>
              </div>
            </div>

            <div className="exp-highlight-tile">
              <div className="exp-highlight-ico">
                <Mountain style={{ width: 19, height: 19 }} />
              </div>
              <div>
                <span className="exp-highlight-kicker">All 4 Seasons</span>
                <strong>Spring, Autumn &amp; Snow</strong>
                <p>Gulmarg, Sonamarg &amp; Tulip bloom</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 03 — FEATURED COVER STORY SPLIT
          ======================================================== */}
      <section className="blog-featured-section">
        <div className="wrap">
          <FadeIn direction="up">
            <article className="blog-featured-card">
              <Link href={`/blog/${featuredPost.slug}`} className="blog-featured-media">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.alt}
                  width={1080}
                  height={720}
                  quality={75}
                  loading="eager"
                  decoding="async"
                  sizes="(max-width: 1024px) 100vw, 54vw"
                  className="blog-featured-img"
                />
                <div className="blog-featured-scrim" aria-hidden="true" />
                <span className="blog-featured-badge">
                  <span>Cover Story · {featuredPost.category}</span>
                </span>
              </Link>

              <div className="blog-featured-body">
                <div>
                  <div className="blog-meta-row">
                    <span>{featuredPost.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span className="blog-meta-time">
                      <Clock style={{ width: 12, height: 12 }} />
                      {featuredPost.readTime}
                    </span>
                    {featuredPost.distanceFromHotel && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{featuredPost.distanceFromHotel}</span>
                      </>
                    )}
                  </div>

                  <h2>
                    <Link href={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link>
                  </h2>
                  <p className="blog-featured-excerpt">{featuredPost.excerpt}</p>

                  <div className="blog-featured-points">
                    {featuredPost.highlights.slice(0, 2).map((pt) => (
                      <div key={pt} className="blog-featured-point">
                        <span className="blog-point-dot" aria-hidden="true" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="blog-featured-footer">
                  <div className="blog-author-chip">
                    <span className="blog-author-avatar" aria-hidden="true">
                      A
                    </span>
                    <div>
                      <strong>{featuredPost.author.name}</strong>
                      <span>{featuredPost.author.role}</span>
                    </div>
                  </div>

                  <Link href={`/blog/${featuredPost.slug}`} className="btn btn-gold btn-sm">
                    <span>Read Full Guide</span>
                    <ArrowRight style={{ width: 15, height: 15 }} />
                  </Link>
                </div>
              </div>
            </article>
          </FadeIn>
        </div>
      </section>

      {/* ========================================================
          SECTION 04 — NEARBY ACTIVITIES DIRECTORY near Dal Lake Boulevard Road & GMB HUB
          ======================================================== */}
      <section id="nearby-activities" className="blog-nearby-section">
        <div className="wrap">
          <div className="blog-nearby-header-grid">
            <FadeIn direction="up">
              <div className="blog-nearby-head-copy">
                <span className="eyebrow eyebrow-wide">
                  <MapPin style={{ width: 13, height: 13, display: 'inline', marginRight: 6 }} />
                  Around 10 Min Drive from Dal Lake · Dal View, Srinagar
                </span>
                <h2>
                  Activities Around <span className="italic-serif text-gold">The Aurum</span>
                </h2>
                <p>
                  From paragliding over Astanmarg ridge and teeing off at Royal Springs Golf
                  Course to sunrise kayaking on Nigeen Lake, Dachigam trails, and Pampore saffron
                  harvests—everything guests love within minutes of our estate.
                </p>
              </div>
            </FadeIn>

            {/* Official Google Business Profile / Google Travel Hub Card */}
            <FadeIn direction="up" delay={0.08}>
              <div className="blog-gmb-hub-card">
                <div className="blog-gmb-hub-top">
                  <span className="blog-gmb-rating-pill">
                    <Star style={{ width: 12, height: 12, fill: 'currentColor' }} />
                    <span>{HOTEL_INFO.googleRating} Google Rating · Dal Lake Boulevard Road</span>
                  </span>
                  <span className="blog-gmb-loc-tag">Official Listing</span>
                </div>

                <h3>{HOTEL_INFO.brand}</h3>
                <p className="blog-gmb-address">{HOTEL_INFO.address.full}</p>

                <div className="blog-gmb-actions">
                  <a
                    href={HOTEL_INFO.urls.googleHotels}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold btn-sm"
                  >
                    <ArrowUpRight style={{ width: 14, height: 14 }} />
                    <span>View Google Travel Profile</span>
                  </a>
                  <a
                    href={HOTEL_INFO.urls.googleMapsDirections}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-white btn-sm"
                  >
                    <Navigation style={{ width: 13, height: 13 }} />
                    <span>GPS Directions</span>
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Zone Filter Tabs */}
          <div
            className="gal-filter-rail blog-nearby-filter-rail"
            role="tablist"
            aria-label="Filter nearby activities around The Aurum"
          >
            {ACTIVITY_ZONES.map((zone) => {
              const isSelected = activeZone === zone;
              const count =
                zone === 'All Activities'
                  ? HOTEL_NEARBY_ACTIVITIES.length
                  : HOTEL_NEARBY_ACTIVITIES.filter((a) => a.zone === zone).length;
              return (
                <button
                  key={zone}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveZone(zone)}
                  className={`gal-filter-pill${isSelected ? ' is-active' : ''}`}
                >
                  <span>{zone}</span>
                  <span className="gal-filter-count">{count}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeZone}
            className="blog-nearby-grid"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: luxuryEase }}
          >
            {filteredActivities.map((activity) => (
              <article key={activity.id} className="blog-nearby-card">
                <Link href={`/blog/${activity.articleSlug}`} className="blog-nearby-media">
                  <Image
                    src={activity.image}
                    alt={activity.alt}
                    width={640}
                    height={390}
                    quality={75}
                    loading="eager"
                    decoding="async"
                    sizes="(max-width: 768px) 50vw, (max-width: 1120px) 33vw, 25vw"
                    className="blog-nearby-img"
                  />
                  <div className="blog-nearby-scrim" aria-hidden="true" />
                  <span className="blog-nearby-dist">{activity.distance}</span>
                </Link>

                <div className="blog-nearby-body">
                  <div>
                    <div className="blog-nearby-meta">
                      <span>{activity.zone}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activity.bestTime}</span>
                    </div>
                    <h3>
                      <Link href={`/blog/${activity.articleSlug}`}>{activity.title}</Link>
                    </h3>
                    <p>{activity.summary}</p>
                  </div>

                  <Link href={`/blog/${activity.articleSlug}`} className="blog-nearby-link">
                    <span>Read Activity Guide</span>
                    <ArrowRight style={{ width: 13, height: 13 }} />
                  </Link>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ========================================================
          SECTION 05 — INTERACTIVE JOURNAL ARCHIVE & EQUAL-HEIGHT GRID
          ======================================================== */}
      <section id="journal-archive" className="blog-archive-section">
        <div className="wrap">
          <FadeIn direction="up">
            <div className="blog-archive-head">
              <span className="eyebrow eyebrow-wide">Curated Reading</span>
              <h2>
                All Stories &amp;{' '}
                <span className="italic-serif text-gold">Activity Guides</span>
              </h2>
              <p>
                Dive deeper into every destination, outdoor adventure, heritage landmark, and culinary
                tradition around The Aurum Luxury Collection.
              </p>
            </div>
          </FadeIn>

          {/* Filter Pills + Live Search Input */}
          <div className="blog-toolbar">
            <div
              className="gal-filter-rail"
              role="tablist"
              aria-label="Filter journal stories by category"
            >
              {BLOG_CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(cat)}
                    className={`gal-filter-pill${isSelected ? ' is-active' : ''}`}
                  >
                    <span>{cat}</span>
                    <span className="gal-filter-count">{getCountForCat(cat)}</span>
                  </button>
                );
              })}
            </div>

            <div className="blog-search-box">
              <Search style={{ width: 15, height: 15 }} className="blog-search-ico" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search paragliding, golf, Dal Lake..."
                aria-label="Search blog articles"
              />
            </div>
          </div>

          {filteredPosts.length > 0 ? (
            <motion.div
              key={`${activeCategory}-${normalizedQuery}`}
              className="blog-cards-grid"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: luxuryEase }}
            >
              {filteredPosts.map((post, idx) => (
                <article key={post.id} className="blog-card">
                  <Link href={`/blog/${post.slug}`} className="blog-card-media">
                    <Image
                      src={post.image}
                      alt={post.alt}
                      width={720}
                      height={450}
                      quality={75}
                      loading="eager"
                      decoding="async"
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 50vw, 33vw"
                      className="blog-card-img"
                    />
                    <div className="blog-card-scrim" aria-hidden="true" />
                    <div className="blog-card-top">
                      <span className="blog-card-cat">{post.category}</span>
                      <span className="blog-card-num" aria-hidden="true">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </Link>

                  <div className="blog-card-body">
                    <div className="blog-card-copy">
                      <div className="blog-card-meta">
                        <span>{post.distanceFromHotel || post.publishedAt}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h3>
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p>{post.excerpt}</p>
                    </div>

                    <div className="blog-card-actions">
                      <Link href={`/blog/${post.slug}`} className="btn btn-outline-navy btn-sm">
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
            </motion.div>
          ) : (
            <div className="blog-empty-state">
              <p>No journal articles match &ldquo;{searchQuery}&rdquo;.</p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All Articles');
                  setSearchQuery('');
                }}
                className="btn btn-outline-navy btn-sm"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ========================================================
          SECTION 06 — CONTINUE EXPLORING THE AURUM
          ======================================================== */}
      <section className="rooms-discover-section">
        <div className="wrap">
          <FadeIn direction="up">
            <div className="rooms-discover-head">
              <span className="eyebrow eyebrow-wide">
                <Compass style={{ width: 14, height: 14, display: 'inline', marginRight: 6 }} />
                The Aurum Sanctuary
              </span>
              <h2>
                Turn Inspiration Into{' '}
                <span className="italic-serif text-gold">Your Kashmir Stay</span>
              </h2>
              <p>
                Explore our handcrafted Dal View chalets, authentic Wazwan dining hall, and
                concierge sightseeing circuit.
              </p>
            </div>
          </FadeIn>

          <ScrollReveal
            className="rooms-discover-grid fac-discover-grid"
            staggerChildren={0.08}
          >
            {discoveryLinks.slice(0, 4).map((link) => {
              const thumb =
                DISCOVERY_MEDIA[link.href] ||
                '/images/gallery/aurum-sunset-deck-srinagar-panorama.webp';
              return (
                <ScrollRevealItem key={link.href} direction="up" distance={22}>
                  <Link href={link.href} className="rooms-discover-card">
                    <div className="rooms-discover-thumb">
                      <Image
                        src={thumb}
                        alt={link.title}
                        width={640}
                        height={420}
                        quality={75}
                        loading="eager"
                        decoding="async"
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="rooms-discover-img"
                      />
                      <span className="rooms-discover-cat">{link.category}</span>
                    </div>
                    <div className="rooms-discover-body">
                      <div>
                        <h3>{link.title}</h3>
                        <p>{link.description}</p>
                      </div>
                      <span className="rooms-discover-cta">
                        <span>Explore</span>
                        <ArrowUpRight style={{ width: 15, height: 15 }} />
                      </span>
                    </div>
                  </Link>
                </ScrollRevealItem>
              );
            })}
          </ScrollReveal>
        </div>
      </section>

      {/* ========================================================
          SECTION 07 — SRINAGAR TRAVEL FAQ & CTA
          ======================================================== */}
      <FAQSection
        page="experiences"
        title="Srinagar Travel & Activities FAQ"
        subtitle="Answers on outdoor activities near Dal Lake Boulevard Road, Dal Lake water sports, Dachigam permits, and reserving your stay."
      />

      <CTASection variant="blog" onOpenBooking={() => openBooking()} />
    </div>
  );
}
