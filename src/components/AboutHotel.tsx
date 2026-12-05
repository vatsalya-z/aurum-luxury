'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { FaCompass, FaMountainSun, FaShieldHalved } from 'react-icons/fa6';
import { motion } from 'framer-motion';
import { HOTEL_INFO } from '@/data/hotelInfo';
import FadeIn from './animations/FadeIn';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { luxuryEase } from './animations/variants';
import MountainParallax from './animations/MountainParallax';

export default function AboutHotel() {
  const reducedMotion = useReducedMotion();

  const pillars = [
    {
      num: '01',
      title: 'Prime Proximity',
      desc: 'In close proximity to Dal Lake Boulevard Road—just a 10 minutes’ drive from Dal Lake, Nishat Bagh, and Indira Gandhi Tulip Garden.',
      icon: <FaCompass style={{ width: 16, height: 16, color: 'var(--gold)' }} />,
    },
    {
      num: '02',
      title: 'Hillside Sanctuary',
      desc: 'Handcrafted wooden cottages and private pine chalets framing sweeping panoramas of Dal Lake and Zabarwan.',
      icon: <FaMountainSun style={{ width: 16, height: 16, color: 'var(--gold)' }} />,
    },
    {
      num: '03',
      title: 'Verified Excellence',
      desc: 'Recognized with a 4.8 / 5 rating across 32 Google reviews, 24-hour concierge care, and authentic Kashmiri dining.',
      icon: <FaShieldHalved style={{ width: 16, height: 16, color: 'var(--gold)' }} />,
    },
  ];

  return (
    <section
      id="about"
      className="section-padding about-editorial-section relative overflow-hidden"
      style={{ backgroundColor: 'var(--ivory)' }}
    >
      <div className="forest-pattern absolute bottom-0 left-0 w-full h-80 opacity-5 pointer-events-none" />

      <div className="container relative" style={{ zIndex: 10 }}>
        {/* Main Editorial Split: Copy Left (Desktop) / Centered Top (Mobile), Landscape Image Right */}
        <div className="about-editorial-grid">
          <FadeIn direction="up" className="about-editorial-copy">
            {/* Mobile Original Brand Logo Emblem */}
            <div className="about-mobile-emblem">
              <Image
                src="/images/aurum-logo-dark.png"
                alt={HOTEL_INFO.fullName}
                width={220}
                height={120}
                className="about-mobile-logo-img"
              />
              <span className="about-mobile-logo-sub">
                MANAGED &amp; MARKETED BY STAY PATTERN · DAL VIEW
              </span>
            </div>

            <span className="eyebrow eyebrow-wide about-eyebrow">
              About the Hotel · Dal Lake Boulevard Road
            </span>

            <h2 className="about-heading">
              Where Modern Luxury <br className="about-heading-break" />
              Meets <span className="italic font-medium text-gold">Ancient Pine &amp; Dal Lake</span>
            </h2>

            <p className="about-lead">
              Situated in close proximity to Dal Lake Boulevard Road—just a 10 minutes’ drive from Dal Lake, Srinagar—Aurum Luxury Collection by Stay Pattern - Dal View is an intimate mountain sanctuary that harmoniously balances authentic Kashmiri woodwork with refined, world-class comforts.
            </p>

            <p className="about-secondary-copy">
              {HOTEL_INFO.taglines.aboutHeading}. From evening wazwan dining in our on-site restaurant to watching
              twilight fall over Dal Lake from your private chalet balcony, every moment is crafted with grace and warmth.
            </p>

            <div className="about-cta-wrap">
              <div className="about-gold-hairline" data-gsap="gold-line" aria-hidden="true" />
              <motion.div
                whileHover={reducedMotion ? {} : { scale: 1.02 }}
                whileTap={reducedMotion ? {} : { scale: 0.98 }}
                style={{ display: 'inline-block' }}
              >
                <Link href="/about" className="btn btn-gold about-story-btn">
                  <span>Explore Our Story</span>
                  <ArrowRight style={{ width: 15, height: 15 }} />
                </Link>
              </motion.div>
            </div>

            {/* Subtle Mountain Glyph Ornament (Approved Mobile Design) */}
            <div className="about-mountain-glyph" aria-hidden="true">
              <svg width="42" height="14" viewBox="0 0 42 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 13L10.5 3L18 11L28 1L41 13" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.1} className="about-editorial-media">
            <div className="about-media-composition">
              <div className="about-img-frame about-img-frame--editorial winter-window-frame">
                <div className="img-inner" data-gsap="reveal-image">
                  <MountainParallax offset={20} style={{ width: '100%', height: '100%', position: 'relative' }}>
                    <Image
                      src="/images/hero/aurum-luxury-collection-dal-lake-srinagar.webp"
                      alt="Aurum Luxury Collection by Stay Pattern - Dal View property in Srinagar overlooking Dal Lake"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      quality={76}
                      style={{ objectFit: 'cover' }}
                    />
                  </MountainParallax>
                  <div className="about-media-scrim" aria-hidden="true" />
                  <div className="about-media-caption">
                    <span>Dal Lake Boulevard Road · Srinagar</span>
                    <strong>Dal Lake &amp; Zabarwan Views</strong>
                  </div>
                </div>
              </div>

              {/* Asymmetric Architectural Craft Inset */}
              <div className="about-secondary-inset" data-gsap="reveal-image">
                <Image
                  src="/images/gallery/aurum-aframe-chalets-courtyard-dusk.webp"
                  alt="Handcrafted Kashmiri timber A-frame chalets glowing softly at twilight near Dal Lake Boulevard Road"
                  fill
                  sizes="(max-width: 768px) 70vw, 240px"
                  quality={75}
                  style={{ objectFit: 'cover' }}
                />
                <div className="about-secondary-inset-cap">
                  <span>Kashmiri Craft</span>
                  <strong>Cedar &amp; Pine Sanctuary</strong>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Architectural 3-Pillar Strip */}
        <div className="about-pillars-grid" data-gsap="stagger-group">
          {pillars.map((pillar) => (
            <div key={pillar.num} data-gsap="stagger-item">
              <motion.div
                className="about-pillar-card"
                whileHover={reducedMotion ? {} : { y: -4 }}
                transition={{ duration: 0.28, ease: luxuryEase }}
              >
                <div className="about-pillar-top">
                  <span className="pillar-num">{pillar.num}</span>
                  <span className="about-pillar-icon">{pillar.icon}</span>
                </div>
                <h4>{pillar.title}</h4>
                <p>{pillar.desc}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
