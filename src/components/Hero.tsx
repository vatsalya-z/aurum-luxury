'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { getImageProps } from 'next/image';
import { ChevronLeft, ChevronRight, Calendar, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { HOTEL_INFO } from '@/data/hotelInfo';
import { luxuryEase } from './animations/variants';
import WinterEnvironment from './animations/WinterEnvironment';

interface HeroProps {
  onOpenBooking?: () => void;
}

interface HeroSlide {
  id: string;
  desktopImage: string;
  mobileImage: string;
  alt: string;
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  subtitle: string;
  desktopPosition: string;
  mobilePosition: string;
}

const SLIDE_DURATION_MS = 7000;

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'twilight-aframe-estate',
    desktopImage: '/images/hero/aurum-hero-1-desktop.webp',
    mobileImage: '/images/hero/aurum-hero-1-mobile.webp',
    alt: 'Illuminated A-frame wooden chalets at twilight overlooking Dal Lake at Aurum Luxury Collection by Stay Pattern - Dal View, Srinagar',
    eyebrow: 'AURUM LUXURY COLLECTION BY STAY PATTERN · DAL VIEW',
    headingPrefix: 'Experience the Art of ',
    headingHighlight: 'Luxury in Kashmir',
    subtitle:
      'Signature A-frame timber cottages and Dal View chalets in close proximity to Dal Lake Boulevard Road, Srinagar.',
    desktopPosition: 'center 42%',
    mobilePosition: 'center 38%',
  },
  {
    id: 'sunset-terrace-panorama',
    desktopImage: '/images/hero/aurum-hero-2-desktop.webp',
    mobileImage: '/images/hero/aurum-hero-2-mobile.webp',
    alt: 'Panoramic golden hour sunset over Dal Lake and Srinagar valley from the private terrace at Aurum Luxury Collection - Dal View',
    eyebrow: '10 MINUTES’ DRIVE FROM DAL LAKE · SRINAGAR',
    headingPrefix: 'Golden Hour Splendour ',
    headingHighlight: 'Above Dal Lake',
    subtitle:
      'Sweeping sunset vistas across Dal Lake and the glittering Srinagar valley from our private terrace.',
    desktopPosition: 'center 46%',
    mobilePosition: 'center 42%',
  },
  {
    id: 'handcrafted-chalet-suite',
    desktopImage: '/images/hero/aurum-hero-3-desktop.webp',
    mobileImage: '/images/hero/aurum-hero-3-mobile.webp',
    alt: 'Authentic handcrafted timber A-frame chalet bedroom suite with emerald velvet headboard and open balcony doors overlooking Dal Lake',
    eyebrow: 'SIGNATURE COTTAGES & DAL VIEW CHALETS',
    headingPrefix: 'Timeless Warmth & ',
    headingHighlight: 'Bespoke Comfort',
    subtitle:
      'Soaring Kashmiri pine interiors, plush emerald suites, and private balconies overlooking Dal Lake.',
    desktopPosition: 'center 46%',
    mobilePosition: 'center 44%',
  },
];

export default function Hero({ onOpenBooking }: HeroProps) {
  const [current, setCurrent] = useState(0);
  const reducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, 54]);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  // Autoplay timer resets whenever `current` changes (manual swipe, arrow, or dot click)
  useEffect(() => {
    const timer = setTimeout(() => {
      nextSlide();
    }, SLIDE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [current, nextSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const slide = HERO_SLIDES[current];
  const slideNumber = String(current + 1).padStart(2, '0');
  const totalSlides = String(HERO_SLIDES.length).padStart(2, '0');

  return (
    <section
      ref={heroRef}
      className="hero"
      aria-roledescription="carousel"
      aria-label="Hotel highlights"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <motion.div
        className="hero-parallax-stage"
        style={{
          y: reducedMotion ? 0 : bgParallaxY,
          willChange: reducedMotion ? 'auto' : 'transform',
        }}
      >
        {HERO_SLIDES.map((s, index) => {
          const isActive = index === current;
          const posStyle = {
            '--hero-pos-desktop': s.desktopPosition,
            '--hero-pos-mobile': s.mobilePosition,
          } as React.CSSProperties;

          const loadProps = index === 0 ? { priority: true as const } : { loading: 'lazy' as const };

          const {
            props: { srcSet: desktopSrcSet },
          } = getImageProps({
            alt: s.alt,
            width: 1920,
            height: 1080,
            sizes: '100vw',
            quality: 78,
            src: s.desktopImage,
            ...loadProps,
          });

          const {
            props: { srcSet: mobileSrcSet, ...imgRest },
          } = getImageProps({
            alt: s.alt,
            width: 900,
            height: 1320,
            sizes: '100vw',
            quality: 78,
            src: s.mobileImage,
            ...loadProps,
          });

          return (
            <div
              key={s.id}
              className={`slide ${isActive ? 'is-active' : ''}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`Slide ${index + 1} of ${HERO_SLIDES.length}`}
              aria-hidden={!isActive}
              style={posStyle}
            >
              <picture className="hero-picture">
                <source media="(min-width: 769px)" srcSet={desktopSrcSet} sizes="100vw" />
                <source media="(max-width: 768px)" srcSet={mobileSrcSet} sizes="100vw" />
                <img
                  {...imgRest}
                  alt={s.alt}
                  fetchPriority={index === 0 ? 'high' : 'low'}
                  decoding={index === 0 ? 'sync' : 'async'}
                  className="hero-slide-img"
                  style={{
                    ...imgRest.style,
                    transform: !reducedMotion && isActive ? 'scale(1.035)' : 'scale(1)',
                    transition: 'transform 8s ease-out',
                  }}
                />
              </picture>
            </div>
          );
        })}
      </motion.div>

      <div className="hero-overlay" aria-hidden="true" />

      <WinterEnvironment intensity="hero" fog={false} frostGlow={false} snowZIndex={5} />

      {/* Hero Body Content */}
      <div className="hero-body">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current}
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? {} : { opacity: 0, y: -12 }}
            transition={{ duration: 0.55, ease: luxuryEase }}
            style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >
            <motion.span
              className="eyebrow eyebrow-wide"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: luxuryEase }}
            >
              {slide.eyebrow}
            </motion.span>

            <motion.h1
              className="hero-title"
              initial={reducedMotion ? false : { opacity: 0, clipPath: 'inset(0 0 100% 0)', y: 16 }}
              animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)', y: 0 }}
              transition={{ duration: 0.72, delay: 0.14, ease: luxuryEase }}
            >
              {slide.headingPrefix}
              <span className="italic-serif" style={{ fontWeight: 500 }}>
                {slide.headingHighlight}
              </span>
            </motion.h1>

            <motion.p
              className="hero-subtitle"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: luxuryEase }}
            >
              {slide.subtitle}
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: luxuryEase }}
            >
              <motion.div
                whileHover={reducedMotion ? {} : { scale: 1.03 }}
                whileTap={reducedMotion ? {} : { scale: 0.97 }}
                transition={{ duration: 0.2 }}
              >
                <Link href="/rooms" className="btn btn-gold btn-lg">
                  <span>Explore Cottages &amp; Chalets</span>
                  <ArrowRight style={{ width: 16, height: 16 }} />
                </Link>
              </motion.div>

              <motion.a
                href={HOTEL_INFO.urls.bookingEngine}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-white btn-lg"
                whileHover={reducedMotion ? {} : { scale: 1.03 }}
                whileTap={reducedMotion ? {} : { scale: 0.97 }}
                transition={{ duration: 0.2 }}
              >
                <Calendar style={{ width: 16, height: 16 }} />
                <span>Book Your Stay</span>
              </motion.a>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Desktop Slider Controls (hidden on mobile via CSS) */}
      <motion.button
        type="button"
        onClick={prevSlide}
        className="lb-btn lb-prev"
        aria-label="Previous slide"
        style={{ left: 24, zIndex: 15 }}
        whileHover={reducedMotion ? {} : { scale: 1.12 }}
        whileTap={reducedMotion ? {} : { scale: 0.92 }}
      >
        <ChevronLeft style={{ width: 22, height: 22 }} />
      </motion.button>

      <motion.button
        type="button"
        onClick={nextSlide}
        className="lb-btn lb-next"
        aria-label="Next slide"
        style={{ right: 24, zIndex: 15 }}
        whileHover={reducedMotion ? {} : { scale: 1.12 }}
        whileTap={reducedMotion ? {} : { scale: 0.92 }}
      >
        <ChevronRight style={{ width: 22, height: 22 }} />
      </motion.button>

      {/* Bottom Slide Counter & Animated Champagne-Gold Progress Indicators */}
      <div className="hero-bottom-controls">
        <div className="hero-slide-counter" aria-live="polite">
          <span className="hero-counter-current">{slideNumber}</span>
          <span className="hero-counter-sep">/</span>
          <span className="hero-counter-total">{totalSlides}</span>
        </div>

        <div className="hero-dots" role="tablist" aria-label="Hero slide indicators">
          {HERO_SLIDES.map((_, idx) => {
            const isActive = idx === current;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setCurrent(idx)}
                className={`hero-dot-pill ${isActive ? 'is-active' : ''}`}
              >
                {isActive && (
                  <motion.span
                    key={`progress-${current}`}
                    className="hero-dot-progress"
                    initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: reducedMotion ? 0 : SLIDE_DURATION_MS / 1000,
                      ease: 'linear',
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Subtle Scroll Indicator (Desktop) */}
      <a href="#about" className="hero-scroll-indicator" aria-label="Scroll to About The Aurum">
        <span className="hero-scroll-label">Scroll</span>
        <span className="hero-scroll-track" aria-hidden="true">
          <span className="hero-scroll-line" />
        </span>
      </a>
    </section>
  );
}
