'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, ArrowRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { HOTEL_INFO } from '@/data/hotelInfo';
import { useBooking } from './ClientLayout';
import FadeIn from './animations/FadeIn';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import WinterEnvironment from './animations/WinterEnvironment';

export type CTAVariant =
  | 'home'
  | 'rooms'
  | 'room-detail'
  | 'gallery'
  | 'experiences'
  | 'facilities'
  | 'contact'
  | 'blog';

interface CTASectionProps {
  variant?: CTAVariant;
  roomName?: string;
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  bgImage?: string;
  primaryBtnText?: string;
  secondaryBtnText?: string;
  secondaryBtnLink?: string;
  onOpenBooking?: () => void;
}

export default function CTASection({
  variant = 'home',
  roomName,
  eyebrow,
  heading,
  subtitle,
  bgImage,
  primaryBtnText,
  secondaryBtnText,
  secondaryBtnLink,
  onOpenBooking,
}: CTASectionProps) {
  const { openBooking } = useBooking();
  const reducedMotion = useReducedMotion();

  const handleBooking = () => {
    if (onOpenBooking) {
      onOpenBooking();
    } else {
      openBooking(roomName);
    }
  };

  // Preset Configurations for each page variant
  const presets: Record<CTAVariant, {
    eyebrow: string;
    heading: string;
    subtitle: string;
    bgImage: string;
    primaryText: string;
    secondaryText: string;
    secondaryLink: string;
    isSecondaryWhatsApp?: boolean;
  }> = {
    home: {
      eyebrow: 'RESERVE YOUR STAY',
      heading: HOTEL_INFO.taglines.ctaHeading,
      subtitle: HOTEL_INFO.taglines.ctaSubtitle,
      bgImage: '/images/cta/aurum-luxury-cta-bg.webp',
      primaryText: 'Book Your Stay',
      secondaryText: 'Explore Cottages & Chalets',
      secondaryLink: '/rooms',
    },
    rooms: {
      eyebrow: 'DIRECT RESERVATION BENEFITS',
      heading: 'Reserve Your Mountain Chalet With Direct Rates',
      subtitle: 'Complimentary gourmet breakfast, best seasonal rates, and personalized itinerary guidance when booking direct.',
      bgImage: '/images/gallery/aurum-hillside-sanctuary-dal-lake.webp',
      primaryText: 'Check Direct Rates',
      secondaryText: 'Contact Concierge',
      secondaryLink: '/contact',
    },
    'room-detail': {
      eyebrow: 'BESPOKE MOUNTAIN LIVING',
      heading: roomName ? `Ready to Experience ${roomName}?` : 'Ready to Reserve Your Mountain Retreat?',
      subtitle: 'Handcrafted timber architecture, climate-controlled warmth, and breathtaking mountain vistas await. Secure your preferred dates directly.',
      bgImage: '/images/gallery/aurum-hillside-sanctuary-dal-lake.webp',
      primaryText: roomName ? `Book ${roomName}` : 'Book This Room',
      secondaryText: 'View All Accommodations',
      secondaryLink: '/rooms',
    },
    gallery: {
      eyebrow: 'EXPERIENCE THE AURUM IN PERSON',
      heading: 'Turn Moments Into Lifelong Kashmiri Memories',
      subtitle: 'Step onto our sunset viewing terrace overlooking Dal Lake, unwind in cedar-crafted chalets, and enjoy serene comfort just a 10 minutes’ drive from Dal Lake.',
      bgImage: '/images/cta/aurum-gallery-cta-bg.webp',
      primaryText: 'Reserve Your Stay',
      secondaryText: 'Explore Cottages & Chalets',
      secondaryLink: '/rooms',
    },
    experiences: {
      eyebrow: 'CURATED VALLEY ITINERARIES',
      heading: 'Begin Your Srinagar Adventure With Us',
      subtitle: 'From private Dal Lake Shikara rides to Mughal heritage gardens and alpine excursions, our concierge arranges every detail.',
      bgImage: '/images/cta/aurum-experiences-cta-bg.webp',
      primaryText: 'Plan With Concierge',
      secondaryText: 'Explore Chalets',
      secondaryLink: '/rooms',
    },
    facilities: {
      eyebrow: 'UNCOMPROMISING KASHMIRI HOSPITALITY',
      heading: 'Authentic Wazwan & Mountain Tranquility',
      subtitle: 'Indulge in royal copper-platter Wazwan, steaming saffron Kahwa, attentive 24-hour room service, and serene luxury in close proximity to Dal Lake Boulevard Road.',
      bgImage: '/images/cta/aurum-facilities-cta-bg.webp',
      primaryText: 'Book Stay & Dining',
      secondaryText: 'Chat on WhatsApp',
      secondaryLink: `https://wa.me/${HOTEL_INFO.contact.whatsapp}?text=${encodeURIComponent('Hello, I would like to enquire about dining, meal plans, and facilities at Aurum Luxury Collection by Stay Pattern - Dal View.')}`,
      isSecondaryWhatsApp: true,
    },
    contact: {
      eyebrow: 'PERSONALIZED ASSISTANCE',
      heading: 'Have Questions About Your Visit to Srinagar?',
      subtitle: 'Our 24/7 front desk & reservations concierge assists with custom chalet bookings, airport transfers, and Kashmir itineraries.',
      bgImage: '/images/facilities/front-desk-concierge.webp',
      primaryText: 'Submit Quick Enquiry',
      secondaryText: 'WhatsApp Helpdesk',
      secondaryLink: `https://wa.me/${HOTEL_INFO.contact.whatsapp}?text=${encodeURIComponent('Hello, I am reaching out to The Aurum Luxury Collection reservations desk.')}`,
      isSecondaryWhatsApp: true,
    },
    blog: {
      eyebrow: 'EXPERIENCE THE STORIES IN PERSON',
      heading: 'Stay Near Dal Lake Boulevard Road, Minutes From Dal Lake',
      subtitle: 'Book your handcrafted cedar chalet directly for best seasonal rates, gourmet breakfast, and curated Srinagar itineraries.',
      bgImage: '/images/cta/aurum-blog-cta-bg.webp',
      primaryText: 'Reserve Your Stay',
      secondaryText: 'Explore Cottages & Chalets',
      secondaryLink: '/rooms',
    },
  };

  const current = presets[variant] || presets.home;

  const displayEyebrow = eyebrow || current.eyebrow;
  const displayHeading = heading || current.heading;
  const displaySubtitle = subtitle || current.subtitle;
  const displayBg = bgImage || current.bgImage;
  const displayPrimary = primaryBtnText || current.primaryText;
  const displaySecondary = secondaryBtnText || current.secondaryText;
  const displaySecondaryLink = secondaryBtnLink || current.secondaryLink;
  const isSecondaryWa = current.isSecondaryWhatsApp;

  return (
    <section className={`cta cta-${variant}`} style={{ overflow: 'hidden' }}>
      <Image
        src={displayBg}
        alt={`The Aurum Luxury Collection - ${displayHeading}`}
        fill
        sizes="100vw"
        quality={75}
        loading="eager"
        decoding="async"
        className="cta-bg"
        style={{ objectFit: 'cover' }}
      />
      <div className="cta-overlay" />

      <WinterEnvironment intensity="subtle" fog={false} snowZIndex={3} />

      <FadeIn direction="up" className="wrap">
        <span className="eyebrow" style={{ color: 'var(--gold-soft)' }}>
          {displayEyebrow}
        </span>
        <h2>{displayHeading}</h2>
        <p>{displaySubtitle}</p>

        <div className="actions">
          <motion.a
            href={HOTEL_INFO.urls.bookingEngine}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold btn-lg"
            whileHover={reducedMotion ? {} : { scale: 1.03 }}
            whileTap={reducedMotion ? {} : { scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            <Calendar style={{ width: 16, height: 16 }} />
            <span>{displayPrimary}</span>
          </motion.a>

          {isSecondaryWa ? (
            <motion.a
              href={displaySecondaryLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa btn-lg"
              whileHover={reducedMotion ? {} : { scale: 1.03 }}
              whileTap={reducedMotion ? {} : { scale: 0.97 }}
              transition={{ duration: 0.2 }}
            >
              <FaWhatsapp style={{ width: 17, height: 17 }} />
              <span>{displaySecondary}</span>
            </motion.a>
          ) : (
            <motion.div
              whileHover={reducedMotion ? {} : { scale: 1.03 }}
              whileTap={reducedMotion ? {} : { scale: 0.97 }}
              transition={{ duration: 0.2 }}
            >
              <Link href={displaySecondaryLink} className="btn btn-line-white btn-lg">
                <span>{displaySecondary}</span>
                <ArrowRight style={{ width: 16, height: 16 }} />
              </Link>
            </motion.div>
          )}
        </div>

        {variant === 'home' && (
          <div style={{ marginTop: 18 }}>
            <Link href="/contact" className="cta-contact-link">
              <span>Contact Reservations</span>
              <ArrowRight style={{ width: 14, height: 14 }} />
            </Link>
          </div>
        )}
      </FadeIn>
    </section>
  );
}
