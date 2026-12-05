'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, CheckCircle2, ArrowRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { HOTEL_INFO } from '@/data/hotelInfo';
import PageHero from './PageHero';
import CTASection from './CTASection';
import FadeIn from './animations/FadeIn';
import { ScrollReveal, ScrollRevealItem } from './animations/ScrollReveal';

interface OfferItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  inclusions: string[];
  stayType: string;
}

const DIRECT_OFFERS: OfferItem[] = [
  {
    id: 'direct-best-rate',
    badge: 'DIRECT PRIVILEGE',
    title: 'Direct Stay Pattern Rate & Priority Concierge',
    subtitle: 'Guaranteed Best Direct Tariffs',
    description:
      'Reserve your Cottage Stay, Chalet Stay, or Duplex Premium Chalet directly through Stay Pattern for transparent seasonal rates with zero third-party surcharge and dedicated pre-arrival concierge support.',
    image: '/images/gallery/aurum-aframe-chalets-twilight.webp',
    inclusions: [
      'Direct reservation confirmation via Stay Pattern booking engine',
      'Priority room allocation & flexible check-in coordination',
      'Complimentary Dal Lake & Srinagar sightseeing itinerary planning',
      '24/7 direct concierge desk on +91 96223 33330',
    ],
    stayType: 'All Cottages & Chalets',
  },
  {
    id: 'dal-view-romantic',
    badge: 'COUPLES & HONEYMOON',
    title: 'Dal View Romantic & Sunset Kahwa Escape',
    subtitle: 'Private Golden Hour Terrace',
    description:
      'Tailored for couples celebrating Kashmir in intimate style—featuring our panoramic Chalet Stay or Duplex Premium Chalet overlooking Dal Lake with warm evening hospitality.',
    image: '/images/rooms/sunset-chalet-lounge.webp',
    inclusions: [
      'Panoramic Dal Lake & mountain sunset vistas',
      'Evening Kashmiri saffron Kahwa service on the terrace',
      'Daily gourmet breakfast (CP) or Half-Board Wazwan dining (MAP)',
      'Private sunrise Shikara excursion coordination (10 min drive)',
    ],
    stayType: 'Chalet Stay & Duplex Premium Chalet',
  },
  {
    id: 'family-valley-retreat',
    badge: 'FAMILY & EXTENDED STAY',
    title: 'Kashmir Valley Retreat with Flexible Meal Plans',
    subtitle: 'Ideal Base Minutes from Dal Lake',
    description:
      'Designed for families and longer Kashmir holidays combining handcrafted timber cottages, pure vegetarian & halal Kashmiri cuisine, and effortless access to Dal Lake Boulevard Road.',
    image: '/images/gallery/kashmiri-dining-hall-khatamband.webp',
    inclusions: [
      'Choice of Room Only (EP), Breakfast (CP), or Breakfast + 1 Meal (MAP)',
      '10 minutes’ drive from Dal Lake, Mughal Gardens & Boulevard Road',
      'Private gated on-site parking & chauffeured excursion coordination',
      'Day trips arranged for Gulmarg, Sonamarg & Pahalgam',
    ],
    stayType: 'Cottage Stay & Multi-Chalet Stays',
  },
];

export default function OffersPageContent() {
  const waOffersUrl = `https://wa.me/${HOTEL_INFO.contact.whatsapp}?text=${encodeURIComponent(
    `Hello, I would like to enquire about direct stay offers and best rates at ${HOTEL_INFO.fullName}.`
  )}`;

  return (
    <div>
      <PageHero
        image="/images/hero/aurum-hero-2-desktop.webp"
        mobileImage="/images/hero/aurum-hero-2-mobile.webp"
        alt="Golden hour views over Dal Lake from Aurum Luxury Collection by Stay Pattern - Dal View in Srinagar"
        eyebrow="CURATED PRIVILEGES · DIRECT RESERVATIONS"
        title="Stay Offers &"
        titleHighlight="Privileges"
        subtitle="Enjoy direct seasonal rates, curated Dal Lake experiences, and flexible meal plans when reserving directly with Aurum Luxury Collection by Stay Pattern - Dal View."
        breadcrumbs={[{ name: 'Home', url: '/' }, { name: 'Offers', url: '/offers' }]}
        size="tall"
      />

      <section className="section-padding" style={{ backgroundColor: 'var(--ivory)' }}>
        <div className="container">
          <FadeIn direction="up">
            <div style={{ textAlign: 'center', maxWidth: 740, margin: '0 auto 52px' }}>
              <span className="eyebrow eyebrow-wide">Direct Stay Pattern Benefits</span>
              <h2 style={{ marginTop: 10 }}>
                Tailored Kashmir{' '}
                <span className="italic font-medium text-gold">Stay Packages</span>
              </h2>
              <p style={{ color: 'var(--muted)', marginTop: 14, fontSize: '1rem', lineHeight: 1.7 }}>
                Located in close proximity to Dal Lake Boulevard Road—just a 10 minutes’ drive from
                Dal Lake—every direct reservation includes attentive concierge care and seamless booking.
              </p>
            </div>
          </FadeIn>

          <ScrollReveal
            staggerChildren={0.12}
            className="offers-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
              gap: 28,
            }}
          >
            {DIRECT_OFFERS.map((offer) => (
              <ScrollRevealItem key={offer.id} direction="up" distance={24}>
                <article
                  style={{
                    background: '#ffffff',
                    borderRadius: 12,
                    overflow: 'hidden',
                    border: '1px solid rgba(20, 42, 37, 0.1)',
                    boxShadow: '0 14px 36px rgba(20, 42, 37, 0.06)',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                  }}
                >
                  <div style={{ position: 'relative', height: 240, overflow: 'hidden' }}>
                    <Image
                      src={offer.image}
                      alt={offer.title}
                      fill
                      sizes="(max-width: 768px) 94vw, 420px"
                      quality={76}
                      style={{ objectFit: 'cover' }}
                    />
                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background:
                          'linear-gradient(180deg, rgba(20,42,37,0.18) 0%, rgba(20,42,37,0.72) 100%)',
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: 16,
                        left: 16,
                        padding: '6px 12px',
                        borderRadius: 999,
                        background: 'rgba(20, 42, 37, 0.9)',
                        border: '1px solid rgba(185, 154, 98, 0.55)',
                        color: 'var(--gold-soft)',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        letterSpacing: '0.12em',
                      }}
                    >
                      {offer.badge}
                    </span>
                    <span
                      style={{
                        position: 'absolute',
                        bottom: 14,
                        left: 16,
                        color: '#fff',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        letterSpacing: '0.04em',
                      }}
                    >
                      {offer.stayType}
                    </span>
                  </div>

                  <div
                    style={{
                      padding: '26px 24px 28px',
                      display: 'flex',
                      flexDirection: 'column',
                      flex: 1,
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.78rem',
                        color: 'var(--gold-ink)',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                      }}
                    >
                      {offer.subtitle}
                    </span>
                    <h3 style={{ margin: '8px 0 12px', fontSize: '1.45rem', color: 'var(--navy)' }}>
                      {offer.title}
                    </h3>
                    <p style={{ color: 'var(--muted)', fontSize: '0.96rem', lineHeight: 1.68, margin: '0 0 18px' }}>
                      {offer.description}
                    </p>

                    <ul
                      style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: '0 0 24px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 9,
                      }}
                    >
                      {offer.inclusions.map((inc) => (
                        <li
                          key={inc}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: 9,
                            fontSize: '0.88rem',
                            color: 'var(--ink)',
                            lineHeight: 1.5,
                          }}
                        >
                          <CheckCircle2
                            style={{
                              width: 16,
                              height: 16,
                              color: 'var(--gold-ink)',
                              flexShrink: 0,
                              marginTop: 2,
                            }}
                          />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>

                    <div
                      style={{
                        marginTop: 'auto',
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 10,
                        paddingTop: 14,
                        borderTop: '1px solid rgba(20, 42, 37, 0.08)',
                      }}
                    >
                      <a
                        href={HOTEL_INFO.urls.bookingEngine}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-gold btn-sm"
                        style={{ flex: 1, justifyContent: 'center', minWidth: 160 }}
                      >
                        <Calendar style={{ width: 14, height: 14 }} />
                        <span>Book Direct</span>
                        <ArrowRight style={{ width: 14, height: 14 }} />
                      </a>
                      <a
                        href={waOffersUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-wa btn-sm"
                        style={{ justifyContent: 'center', padding: '0 16px' }}
                        aria-label={`Enquire on WhatsApp about ${offer.title}`}
                      >
                        <FaWhatsapp style={{ width: 16, height: 16 }} />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              </ScrollRevealItem>
            ))}
          </ScrollReveal>

          <FadeIn direction="up" delay={0.1}>
            <div
              style={{
                marginTop: 48,
                padding: '28px 28px',
                borderRadius: 12,
                background: 'var(--navy)',
                color: '#fff',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 20,
              }}
            >
              <div>
                <span className="eyebrow" style={{ color: 'var(--gold-soft)' }}>
                  Explore Accommodations
                </span>
                <h3 style={{ color: '#fff', margin: '6px 0 4px', fontSize: '1.5rem' }}>
                  Compare Cottages, Chalets &amp; Duplex Premium Chalet
                </h3>
                <p style={{ color: '#DDD8CE', margin: 0, fontSize: '0.94rem' }}>
                  View complete amenities, layouts, and meal plans before reserving on Stay Pattern.
                </p>
              </div>
              <Link href="/rooms" className="btn btn-gold btn-sm">
                <span>Explore Cottages &amp; Chalets</span>
                <ArrowRight style={{ width: 15, height: 15 }} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <CTASection variant="rooms" />
    </div>
  );
}
