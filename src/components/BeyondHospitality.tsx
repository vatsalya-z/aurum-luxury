'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Utensils, Compass, Mountain } from 'lucide-react';
import { motion } from 'framer-motion';
import FadeIn from './animations/FadeIn';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { luxuryEase } from './animations/variants';
import WinterEnvironment from './animations/WinterEnvironment';

export default function BeyondHospitality() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="experience" className="beyond-editorial-section relative overflow-hidden">
      {/* Full-Bleed Panoramic Dal Lake Background */}
      <div className="beyond-bg-media" aria-hidden="true">
        <Image
          src="/images/destinations/dal-lake-shikara.webp"
          alt="Shikara gliding across Dal Lake at golden hour in Srinagar"
          fill
          sizes="100vw"
          quality={70}
          style={{ objectFit: 'cover' }}
          data-gsap="parallax"
        />
        <div className="beyond-bg-scrim" />
      </div>

      <WinterEnvironment intensity="subtle" fog={false} snowZIndex={4} />

      <div className="container relative" style={{ zIndex: 10 }}>
        <div className="beyond-editorial-layout">
          {/* Left Editorial Storytelling Block */}
          <FadeIn direction="up" className="beyond-editorial-copy">
            <span className="eyebrow eyebrow-wide">Curated Living</span>
            <h2>
              Curated <span className="italic font-medium text-gold">Experiences</span>
            </h2>
            <div className="beyond-gold-rule" data-gsap="gold-line" aria-hidden="true" />
            <p className="beyond-lead">
              Thoughtfully arranged moments that let you live the quiet spirit of Kashmir.
            </p>
            <p className="beyond-subcopy">
              A stay at The Aurum extends far beyond refined suites. Savour royal Kashmiri Wazwan inside
              our timber dining hall, glide across Dal Lake at dawn, or ascend forested Zabarwan ridges
              with private concierge logistics.
            </p>
            <div className="beyond-actions">
              <Link href="/experiences" className="btn btn-gold">
                <span>Explore Experiences</span>
                <ArrowRight style={{ width: 15, height: 15 }} />
              </Link>
              <Link href="/blog" className="btn btn-line-white">
                <span>Explore Blog</span>
                <ArrowRight style={{ width: 15, height: 15 }} />
              </Link>
            </div>
          </FadeIn>

          {/* Right Curated Pillar Stack (Dining, Dal Lake Shikara, Mountain Excursions) */}
          <div className="beyond-pillars-stack" data-gsap="stagger-group">
            <div data-gsap="stagger-item">
              <motion.div
                className="beyond-pillar-glass"
                whileHover={reducedMotion ? {} : { y: -4 }}
                transition={{ duration: 0.3, ease: luxuryEase }}
              >
                <div className="beyond-pillar-thumb" data-gsap="reveal-image" style={{ position: 'relative' }}>
                  <Image
                    src="/images/facilities/royal-wazwan-trami-dining.webp"
                    alt="Royal Kashmiri Wazwan and saffron Samovar Kahwa served at The Aurum Srinagar"
                    fill
                    sizes="(max-width: 768px) 92vw, 240px"
                    quality={75}
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className="beyond-pillar-body">
                  <span className="beyond-pillar-tag">
                    <Utensils style={{ width: 12, height: 12 }} />
                    <span>Culinary Heritage</span>
                  </span>
                  <h3>Kashmiri Wazwan &amp; Alpine Dining</h3>
                  <p>
                    From fragrant Rogan Josh, Rista, and pure veg specialties to freshly brewed saffron
                    Kahwa under our carved Khatamband dining ceiling.
                  </p>
                  <Link href="/facilities" className="beyond-pillar-link">
                    <span>Explore Dining</span>
                    <ArrowRight style={{ width: 14, height: 14 }} />
                  </Link>
                </div>
              </motion.div>
            </div>

            <div data-gsap="stagger-item">
              <motion.div
                className="beyond-pillar-glass"
                whileHover={reducedMotion ? {} : { y: -4 }}
                transition={{ duration: 0.3, ease: luxuryEase }}
              >
                <div className="beyond-pillar-thumb" data-gsap="reveal-image" style={{ position: 'relative' }}>
                  <Image
                    src="/images/gallery/dal-lake-panoramic-shikara-view.webp"
                    alt="Dal Lake panoramic shikara view near Dal Lake Boulevard Road Srinagar"
                    fill
                    sizes="(max-width: 768px) 92vw, 240px"
                    quality={75}
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className="beyond-pillar-body">
                  <span className="beyond-pillar-tag">
                    <Compass style={{ width: 12, height: 12 }} />
                    <span>Dal Lake &amp; Sightseeing</span>
                  </span>
                  <h3>Shikara Cruises &amp; Imperial Gardens</h3>
                  <p>
                    Sunrise Shikara rides past floating flower markets and scenic loops through Nishat
                    Bagh, Shalimar, Tulip Garden, and Pari Mahal.
                  </p>
                  <Link href="/experiences" className="beyond-pillar-link">
                    <span>Discover Sights</span>
                    <ArrowRight style={{ width: 14, height: 14 }} />
                  </Link>
                </div>
              </motion.div>
            </div>

            <div data-gsap="stagger-item">
              <motion.div
                className="beyond-pillar-glass"
                whileHover={reducedMotion ? {} : { y: -4 }}
                transition={{ duration: 0.3, ease: luxuryEase }}
              >
                <div className="beyond-pillar-thumb" data-gsap="reveal-image" style={{ position: 'relative' }}>
                  <Image
                    src="/images/gallery/aurum-sunset-deck-srinagar-panorama.webp"
                    alt="Open-air sunset terrace and Himalayan valley excursions from Dal Lake Boulevard Road"
                    fill
                    sizes="(max-width: 768px) 92vw, 240px"
                    quality={75}
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className="beyond-pillar-body">
                  <span className="beyond-pillar-tag">
                    <Mountain style={{ width: 12, height: 12 }} />
                    <span>Mountain Excursions</span>
                  </span>
                  <h3>Valley Drives &amp; Sunset Hospitality</h3>
                  <p>
                    Chauffeured trips to Gulmarg Gondola, Sonamarg glaciers, and Zabarwan trails—anchored
                    by serene twilight warmth back at Dal Lake Boulevard Road.
                  </p>
                  <Link href="/blog" className="beyond-pillar-link">
                    <span>Activity Guides</span>
                    <ArrowRight style={{ width: 14, height: 14 }} />
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
