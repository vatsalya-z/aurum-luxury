'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import AboutHotel from '@/components/AboutHotel';
import { useBooking } from '@/components/ClientLayout';

const RoomsSection = dynamic(() => import('@/components/RoomsSection'));
const BeyondHospitality = dynamic(() => import('@/components/BeyondHospitality'));
const FacilitiesSection = dynamic(() => import('@/components/FacilitiesSection'));
const Gallery = dynamic(() => import('@/components/Gallery'));
const Experiences = dynamic(() => import('@/components/Experiences'));
const LocationSection = dynamic(() => import('@/components/LocationSection'));
const Reviews = dynamic(() => import('@/components/Reviews'));
const FAQSection = dynamic(() => import('@/components/FAQSection'));
const RelatedPages = dynamic(() => import('@/components/seo/RelatedPages'));
const CTASection = dynamic(() => import('@/components/CTASection'));

export default function HomePageClient() {
  const { openBooking } = useBooking();

  return (
    <>
      {/* 1. Hero Section (Full-Bleed with Slow Zoom & Booking Triggers) */}
      <Hero onOpenBooking={() => openBooking()} />

      {/* 2. Recognized Excellence / Trust Ribbon */}
      <TrustBar />

      {/* 3. About Section (2-Column with Floating Luxury Card & 3 Pillars) */}
      <AboutHotel />

      {/* 4. Elite Residences / Rooms & Suites */}
      <RoomsSection onEnquire={(roomName) => openBooking(roomName)} />

      {/* 5. Experience / Property Highlights (Dining & Adventures Visual Split Showcase) */}
      <BeyondHospitality />

      {/* 6. Exceptional Comforts (Verified Facilities Grid) */}
      <FacilitiesSection darkVariant={false} showFilters={false} redirectToFacilities={true} />

      {/* 7. Capturing Memories (Asymmetric Masonry Gallery with Filters & Lightbox) */}
      <Gallery showFilters={true} initialLimit={6} redirectToGallery={true} />

      {/* 8. Destination / Srinagar Escapes (Experiences & Attractions) */}
      <Experiences showImages={true} layout="carousel-mobile" />

      {/* 10. Plan Your Escape (Coordinates, Contact & Interactive Map) */}
      <LocationSection />

      {/* 11. Trusted by Discerning Guests (TripAdvisor & Google Reviews Slider) */}
      <Reviews />

      {/* 12. Frequently Asked Questions (AEO & Answer Engines) */}
      <FAQSection limit={6} />

      {/* 13. Contextual Internal Linking */}
      <RelatedPages
        currentPath="/"
        title="Explore The Aurum Collection"
        subtitle="Navigate through our handcrafted chalets, dining options, and Srinagar excursions."
      />

      {/* 14. Final Call to Action / Direct Reservation Desk */}
      <CTASection onOpenBooking={() => openBooking()} />
    </>
  );
}
