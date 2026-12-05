'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Clock, ArrowRight, ArrowUpRight, ExternalLink, Compass } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { ATTRACTIONS } from '@/data/attractions';
import { HOTEL_INFO } from '@/data/hotelInfo';
import FadeIn from './animations/FadeIn';
import { ScrollReveal, ScrollRevealItem } from './animations/ScrollReveal';

interface ExperiencesProps {
  showImages?: boolean;
  layout?: 'carousel-mobile' | 'stack-mobile';
}

export default function Experiences({
  showImages = true,
  layout = 'stack-mobile',
}: ExperiencesProps) {
  const mobileLayoutClass =
    layout === 'carousel-mobile' ? 'experiences-carousel-mobile' : 'experiences-stack-mobile';

  return (
    <section id="experiences" className="section-padding exp-home-section relative overflow-hidden">
      <div className="forest-pattern absolute bottom-0 left-0 w-full h-80 opacity-5 pointer-events-none" />

      <div className="container relative" style={{ zIndex: 10 }}>
        {/* Luxury Section Header */}
        <FadeIn direction="up">
          <div className="head exp-home-head" style={{ marginBottom: layout === 'carousel-mobile' ? 24 : undefined }}>
            <span className="eyebrow eyebrow-wide">Curated Srinagar Escapes</span>
            <h2>
              Discover the Beauty of{' '}
              <span className="italic font-medium text-gold">Srinagar</span>
            </h2>
            <p>
              Perched peacefully in close proximity to Dal Lake Boulevard Road — placing you minutes from Dal Lake
              Shikara cruises, imperial Mughal gardens, and Himalayan botanical terraces.
            </p>
          </div>
        </FadeIn>

        {layout === 'carousel-mobile' && (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span className="swipe-hint-mobile">
              <span>Swipe to explore Srinagar</span>
              <ArrowRight style={{ width: 13, height: 13 }} />
            </span>
          </div>
        )}

        {/* 3-Column Architectural Destination Cards (Horizontal Snap Carousel on Mobile) */}
        <ScrollReveal className={`grid g3 exp-escape-grid ${mobileLayoutClass}`} staggerChildren={0.07}>
          {ATTRACTIONS.map((item, idx) => {
            const cardNumber = String(idx + 1).padStart(2, '0');
            const waVisitUrl = `https://wa.me/${HOTEL_INFO.contact.whatsapp}?text=${encodeURIComponent(
              `Hello, I am staying at The Aurum Luxury Collection and would like concierge assistance planning a visit to ${item.name}.`
            )}`;

            return (
              <ScrollRevealItem
                key={item.id}
                direction="up"
                distance={20}
                className="exp-escape-grid-item"
              >
                <article className="exp-escape-card" aria-label={item.name}>
                  {showImages && (
                    <div className="exp-escape-media">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        width={760}
                        height={480}
                        quality={75}
                        loading="eager"
                        decoding="async"
                        sizes="(max-width: 639px) 84vw, (max-width: 1024px) 50vw, 33vw"
                        className="exp-escape-img"
                      />
                      <div className="exp-escape-scrim" aria-hidden="true" />

                      <div className="exp-escape-top">
                        <span className="exp-escape-cat">{item.category}</span>
                        <span className="exp-escape-num" aria-hidden="true">
                          {cardNumber}
                        </span>
                      </div>

                      <div className="exp-escape-geo">
                        <span className="exp-escape-chip exp-escape-chip--gold">
                          <MapPin style={{ width: 11, height: 11 }} />
                          <span>{item.distance}</span>
                        </span>
                        <span className="exp-escape-chip">
                          <Clock style={{ width: 11, height: 11 }} />
                          <span>{item.travelTime}</span>
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="exp-escape-body">
                    <div className="exp-escape-copy">
                      {!showImages && (
                        <div className="exp-escape-noimg-meta">
                          <span className="exp-escape-cat">{item.category}</span>
                          <span className="exp-escape-num-inline">
                            {cardNumber} · {item.distance}
                          </span>
                        </div>
                      )}

                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                    </div>

                    {item.highlight && (
                      <div className="exp-escape-highlight">
                        <span className="exp-escape-hl-kicker">Signature Experience</span>
                        <span className="exp-escape-hl-text">{item.highlight}</span>
                      </div>
                    )}

                    <div className="exp-escape-actions">
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          item.name + ' Srinagar'
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-navy btn-sm"
                      >
                        <span>Directions</span>
                        <ExternalLink style={{ width: 13, height: 13 }} />
                      </a>
                      <a
                        href={waVisitUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-gold btn-sm"
                      >
                        <span>Plan Visit</span>
                        <ArrowUpRight style={{ width: 14, height: 14 }} />
                      </a>
                    </div>
                  </div>
                </article>
              </ScrollRevealItem>
            );
          })}
        </ScrollReveal>

        {/* Refined Dark-Navy & Gold Concierge Banner Footer */}
        <FadeIn direction="up" delay={0.12}>
          <div className="exp-escape-concierge">
            <div className="exp-escape-concierge-copy">
              <span className="exp-escape-concierge-kicker">
                <Compass style={{ width: 13, height: 13 }} />
                <span>Private Travel &amp; Shikara Desk</span>
              </span>
              <h3>Explore All 12 Landmarks &amp; Custom Kashmir Itineraries</h3>
              <p>
                From early-morning Shikara rides to private Gulmarg, Sonamarg &amp; Pahalgam day
                excursions, our 24-hour concierge desk arranges seamless local transport.
              </p>
            </div>

            <div className="exp-escape-concierge-btns">
              <Link href="/experiences" className="btn btn-gold btn-sm">
                <span>All 12 Sights Guide</span>
                <ArrowRight style={{ width: 14, height: 14 }} />
              </Link>
              <Link href="/contact" className="btn btn-outline-white btn-sm">
                <FaWhatsapp style={{ width: 15, height: 15 }} />
                <span>Concierge Desk</span>
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
