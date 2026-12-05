'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Mail, ArrowUpRight } from 'lucide-react';
import { FaPhoneAlt } from 'react-icons/fa';
import { HOTEL_INFO } from '@/data/hotelInfo';
import { ROOMS } from '@/data/rooms';
import FadeIn from './animations/FadeIn';
import { ScrollReveal, ScrollRevealItem } from './animations/ScrollReveal';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="forest-pattern absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" />

      <div className="container relative" style={{ zIndex: 10 }}>
        <ScrollReveal className="cols" staggerChildren={0.1}>
          {/* Column 1: Brand Logo & Mission (Footer About Us) */}
          <ScrollRevealItem className="footer-about">
            <Link
              href="/"
              className="brand brand--footer-stack"
              style={{ marginBottom: 16 }}
              aria-label={HOTEL_INFO.fullName}
            >
              <Image
                src="/images/aurum-logo-white.png"
                alt={HOTEL_INFO.fullName}
                width={260}
                height={142}
                loading="eager"
                decoding="async"
                className="footer-brand-logo-img"
              />
              <span className="footer-brand-tagline">
                MANAGED &amp; MARKETED BY STAY PATTERN · DAL VIEW
              </span>
            </Link>

            <p style={{ marginTop: 20, color: '#DDD8CE', fontSize: '0.94rem', lineHeight: 1.75, maxWidth: 360 }}>
              An ultra-luxury sanctuary in close proximity to Dal Lake Boulevard Road, Srinagar — just a 10 minutes’ drive from Dal Lake, offering handcrafted wooden cottages, panoramic Dal View chalets, and authentic Kashmiri hospitality.
            </p>

            <div style={{ marginTop: 20 }}>
              <a
                href={HOTEL_INFO.urls.googleHotels}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  color: 'var(--gold)',
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  letterSpacing: '0.04em',
                }}
              >
                <span>Google Hotels Rating: {HOTEL_INFO.googleRating} ★ (32 reviews)</span>
                <ArrowUpRight style={{ width: 14, height: 14 }} />
              </a>
            </div>
          </ScrollRevealItem>

          {/* Column 2: Quick Links */}
          <ScrollRevealItem>
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/rooms">Cottages &amp; Chalets</Link></li>
              <li><Link href="/facilities">Dining &amp; Comforts</Link></li>
              <li><Link href="/gallery">Photo Gallery</Link></li>
            </ul>
          </ScrollRevealItem>

          {/* Column 3: Discover & Experiences */}
          <ScrollRevealItem>
            <h4>Discover</h4>
            <ul>
              <li><Link href="/experiences">Experiences</Link></li>
              <li><Link href="/offers">Direct Offers</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/#reviews">Guest Reviews</Link></li>
              <li><Link href="/#faq">Frequently Asked Questions</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </ScrollRevealItem>

          {/* Column 4: Cottages & Chalets */}
          <ScrollRevealItem>
            <h4>Cottages &amp; Chalets</h4>
            <ul>
              {ROOMS.map((room) => (
                <li key={room.id}>
                  <Link href={`/rooms/${room.slug}`}>{room.name}</Link>
                </li>
              ))}
              <li><Link href="/rooms">Explore All Cottages &amp; Chalets</Link></li>
            </ul>
          </ScrollRevealItem>

          {/* Column 5: Coordinates & Reservation Desk */}
          <ScrollRevealItem>
            <h4>Coordinates</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: '0.92rem', color: '#DDD8CE' }}>
              <div style={{ display: 'flex', gap: 10 }}>
                <MapPin style={{ width: 18, height: 18, color: 'var(--gold)', flexShrink: 0, marginTop: 2 }} />
                <span>{HOTEL_INFO.address.full}</span>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <FaPhoneAlt style={{ width: 16, height: 16, color: 'var(--gold)', flexShrink: 0, marginTop: 2 }} />
                <a href={`tel:${HOTEL_INFO.contact.phone}`} style={{ color: '#fff', fontWeight: 600 }}>
                  {HOTEL_INFO.contact.phoneDisplay}
                </a>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <Mail style={{ width: 18, height: 18, color: 'var(--gold)', flexShrink: 0 }} />
                <span>{HOTEL_INFO.contact.email}</span>
              </div>
              <div style={{ marginTop: 8 }}>
                <a
                  href={HOTEL_INFO.urls.googleMapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--gold)', display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.84rem', fontWeight: 600 }}
                >
                  <span>Directions on Google Maps</span>
                  <ArrowUpRight style={{ width: 13, height: 13 }} />
                </a>
              </div>
            </div>
          </ScrollRevealItem>
        </ScrollReveal>

        {/* Footer Bottom */}
        <FadeIn direction="up" delay={0.2}>
          <div className="footer-bottom">
            <div>
              <p style={{ margin: 0 }}>
                © {currentYear} {HOTEL_INFO.fullName}. Managed by Stay Pattern. All rights reserved.
              </p>
            </div>
            <div className="footer-legal-links" style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
              <Link href="/privacy-policy" style={{ color: '#B8BEB6' }}>Privacy Policy</Link>
              <Link href="/terms-conditions" style={{ color: '#B8BEB6' }}>Terms & Conditions</Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
