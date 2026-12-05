'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Users, Bed, Mountain, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Room } from '@/data/rooms';
import { HOTEL_INFO } from '@/data/hotelInfo';
import { useBooking } from './ClientLayout';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { luxuryEase } from './animations/variants';

interface RoomCardProps {
  room: Room;
  index?: number;
  isActive?: boolean;
  onEnquire?: (roomName: string) => void;
}

export default function RoomCard({ room, index = 0, isActive = false, onEnquire }: RoomCardProps) {
  const { openBooking } = useBooking();
  const reducedMotion = useReducedMotion();
  const primaryImage = room.images[0];

  const handleEnquire = () => {
    if (onEnquire) {
      onEnquire(room.name);
    } else {
      openBooking(room.name);
    }
  };

  return (
    <motion.article
      className={`room-card-shawinn room-card-editorial ${isActive ? 'is-mobile-active' : ''}`}
      aria-label={room.name}
      initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={reducedMotion ? {} : { y: -7 }}
      whileTap={reducedMotion ? {} : { scale: 0.988 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: luxuryEase }}
    >
      {/* Top Champagne-Gold Architectural Accent */}
      <div className="room-card-gold-bar" aria-hidden="true" />

      {/* Clean Full-Bleed Landscape Image Frame */}
      <Link
        href={`/rooms/${room.slug}`}
        className="card-img-wrap"
        data-gsap="reveal-image"
        aria-label={`Explore ${room.name}`}
      >
        <Image
          src={primaryImage.src}
          alt={primaryImage.alt}
          fill
          sizes="(max-width: 768px) 92vw, (max-width: 1200px) 48vw, 420px"
          quality={76}
          style={{ objectFit: 'cover' }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(20, 42, 37,0.1) 0%, transparent 45%, rgba(20, 42, 37,0.62) 100%)',
            pointerEvents: 'none',
          }}
        />
        {room.isPopular && (
          <span className="card-badge card-badge--luxe">
            <span>Signature Stay</span>
          </span>
        )}
        <div className="room-card-img-meta">
          <span>{room.view}</span>
          {room.sizeSqFt ? <span>{room.sizeSqFt} sq ft</span> : null}
        </div>
      </Link>

      {/* Warm Ivory Editorial Card Content */}
      <div className="card-content">
        <div className="room-card-eyebrow">
          <span>✦</span>
          <span>{room.stayLabel}</span>
        </div>

        <h3>
          <Link href={`/rooms/${room.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
            {room.name}
          </Link>
        </h3>

        <div className="room-specs-chips">
          <span className="room-spec-chip">
            <Users />
            <span>Up to {room.maxGuests} Guests</span>
          </span>
          <span className="room-spec-chip">
            <Bed />
            <span>{room.bedType}</span>
          </span>
          <span className="room-spec-chip room-spec-chip--hide-sm">
            <Mountain />
            <span>{room.view}</span>
          </span>
        </div>

        <p>{room.shortDescription}</p>

        <div className="room-card-footer">
          <div className="room-card-rate-block">
            <span className="room-card-rate">{room.rateDisplay}</span>
            <Link href={`/rooms/${room.slug}`} className="room-card-details-link">
              Explore Stay →
            </Link>
          </div>

          <a
            href={HOTEL_INFO.urls.bookingEngine}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold btn-sm room-card-book-btn"
            aria-label={`Book Stay in ${room.name}`}
          >
            <span>Book Stay</span>
            <ArrowRight style={{ width: 13, height: 13 }} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
