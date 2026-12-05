import { HOTEL_INFO } from '@/data/hotelInfo';
import { ROOMS, Room } from '@/data/rooms';
import { SITE_URL, getCanonicalUrl } from './canonical';

/**
 * Builds comprehensive Schema.org JSON-LD for The Aurum Luxury Collection.
 * Adheres strictly to Schema.org Hotel, LodgingBusiness, and LocalBusiness specifications.
 */

function buildImageObject(
  src: string,
  name: string,
  description: string,
  representativeOfPage = false
) {
  const absoluteUrl = src.startsWith('http') ? src : `${SITE_URL}${src}`;
  return {
    '@type': 'ImageObject',
    url: absoluteUrl,
    contentUrl: absoluteUrl,
    name,
    caption: name,
    description,
    creditText: HOTEL_INFO.fullName,
    copyrightNotice: `© ${HOTEL_INFO.fullName}`,
    ...(representativeOfPage ? { representativeOfPage: true } : {}),
  };
}

export function generateHotelSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Hotel', 'LodgingBusiness', 'LocalBusiness'],
    '@id': `${SITE_URL}/#hotel`,
    name: HOTEL_INFO.fullName,
    alternateName: ['The Aurum', 'The Aurum Hotel Kashmir', 'The Aurum Luxury Collection'],
    description:
      'Aurum Luxury Collection by Stay Pattern - Dal View is a 4-star boutique hotel in close proximity to Dal Lake Boulevard Road, Srinagar, Jammu & Kashmir, offering luxury cottages, Dal View chalets, dining, and warm Kashmiri hospitality.',
    url: SITE_URL,
    logo: buildImageObject(
      '/images/aurum-logo-white.png',
      `${HOTEL_INFO.fullName} Official Logo`,
      'Official crest and wordmark of Aurum Luxury Collection by Stay Pattern - Dal View, Srinagar'
    ),
    image: [
      buildImageObject(
        '/images/hero/aurum-luxury-collection-dal-lake-srinagar.webp',
        'Aurum Luxury Collection by Stay Pattern - Dal View Exterior in Srinagar',
        'Illuminated timber cottages and Dal View chalets in close proximity to Dal Lake Boulevard Road, Srinagar',
        true
      ),
      buildImageObject(
        '/images/gallery/aurum-sunset-deck-srinagar-panorama.webp',
        'Sunset Viewing Terrace Overlooking Dal Lake Srinagar',
        'Panoramic golden sunset view over Dal Lake and Zabarwan mountains from The Aurum viewing terrace'
      ),
      buildImageObject(
        '/images/gallery/aurum-aframe-chalets-mountain-panorama.webp',
        'A-Frame Mountain Chalets Panorama in Srinagar',
        'Handcrafted A-frame timber chalets framed by forested Zabarwan slopes near Dal Lake'
      ),
      buildImageObject(
        '/images/gallery/aurum-sunset-chalet-emerald-suite.webp',
        'Duplex Premium Sunset View Chalet Emerald Master Suite',
        'Emerald velvet king suite with handcrafted timber coffered ceiling and Dal Lake balcony'
      ),
      buildImageObject(
        '/images/gallery/aurum-luxury-cottage-master-suite.webp',
        'Cottage Stay King Bedroom Interior at The Aurum Srinagar',
        'Warm Kashmiri wooden bedroom suite with channel-tufted headboard and ambient lighting'
      ),
      buildImageObject(
        '/images/facilities/dining-hall-wazwan.webp',
        'Kashmiri Wazwan & Fine Dining Hall at The Aurum',
        'Boutique Khatamband timber dining room serving authentic Kashmiri Wazwan and saffron Kahwa'
      ),
    ],
    sameAs: [
      HOTEL_INFO.urls.googleHotels,
      HOTEL_INFO.urls.googleMapsDirections,
      'https://www.tripadvisor.in/Hotel_Review-g297623-d34391477-Reviews-Aurum_Luxury_Collection_by_Stay_Pattern-Srinagar_Srinagar_District_Kashmir_Jammu_and_.html',
      HOTEL_INFO.urls.stayPatternListing,
      HOTEL_INFO.urls.agodaListing,
      HOTEL_INFO.urls.makeMyTripListing,
      HOTEL_INFO.urls.goibiboListing,
    ],
    knowsAbout: [
      'Kashmir Luxury Travel',
      'Srinagar Boutique Chalets',
      'Dal Lake Sunset Views',
      'Authentic Kashmiri Wazwan Cuisine',
      'Zabarwan Mountain Stays',
      'close proximity to Dal Lake Boulevard Road Hospitality',
    ],
    starRating: {
      '@type': 'Rating',
      ratingValue: '4',
      bestRating: '5',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: HOTEL_INFO.googleRating.toString(),
      reviewCount: HOTEL_INFO.reviewCount.toString(),
      bestRating: '5',
      worstRating: '1',
    },
    priceRange: '₹₹₹',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, Credit Card, Debit Card, UPI, Net Banking',
    telephone: HOTEL_INFO.contact.phone,
    email: HOTEL_INFO.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: HOTEL_INFO.address.line1,
      addressLocality: HOTEL_INFO.address.city,
      addressRegion: HOTEL_INFO.address.state,
      postalCode: HOTEL_INFO.address.postalCode,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 34.0941256,
      longitude: 74.9056223,
    },
    hasMap: HOTEL_INFO.urls.googleMapsDirections,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    checkinTime: '14:00',
    checkoutTime: '12:00',
    parentOrganization: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Stay Pattern',
      url: 'https://www.staypattern.com',
    },
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Free High-Speed Wi-Fi', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Complimentary Private Parking', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Individual Climate Control Heating & Cooling', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'On-site Kashmiri Restaurant', value: true },
      { '@type': 'LocationFeatureSpecification', name: '24-hour Room Service', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Dal Lake & Mountain View Balconies', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Handcrafted Timber Woodwork', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Concierge Desk & Excursion Arrangements', value: true },
    ],
    containsPlace: ROOMS.map((r) => ({
      '@type': 'HotelRoom',
      '@id': `${SITE_URL}/rooms/${r.slug}#room`,
      name: r.name,
      description: r.shortDescription,
      occupancy: {
        '@type': 'QuantitativeValue',
        maxValue: r.maxGuests,
        unitText: 'Guests',
      },
      bed: {
        '@type': 'BedDetails',
        numberOfBeds: 1,
        typeOfBed: r.bedType,
      },
      amenityFeature: r.amenities.slice(0, 8).map((a) => ({
        '@type': 'LocationFeatureSpecification',
        name: a.name,
        value: true,
      })),
    })),
  };
}

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: HOTEL_INFO.fullName,
    description: 'Official website of The Aurum Luxury Collection by Stay Pattern, Srinagar, Kashmir.',
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: HOTEL_INFO.fullName,
      logo: `${SITE_URL}/images/aurum-logo-white.png`,
    },
    inLanguage: 'en-IN',
  };
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: HOTEL_INFO.fullName,
    alternateName: 'Stay Pattern Kashmir',
    url: SITE_URL,
    logo: `${SITE_URL}/images/aurum-logo-white.png`,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: HOTEL_INFO.contact.phone,
        contactType: 'reservations',
        areaServed: 'IN',
        availableLanguage: ['en', 'hi', 'ks'],
      },
    ],
    sameAs: [
      HOTEL_INFO.urls.googleHotels,
      HOTEL_INFO.urls.googleMapsDirections,
      'https://www.tripadvisor.in/Hotel_Review-g297623-d34391477-Reviews-Aurum_Luxury_Collection_by_Stay_Pattern-Srinagar_Srinagar_District_Kashmir_Jammu_and_.html',
      HOTEL_INFO.urls.stayPatternListing,
      HOTEL_INFO.urls.agodaListing,
      HOTEL_INFO.urls.makeMyTripListing,
      HOTEL_INFO.urls.goibiboListing,
    ],
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : getCanonicalUrl(item.url),
    })),
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

export function generateRoomSchema(room: Room) {
  const roomUrl = `${SITE_URL}/rooms/${room.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': ['HotelRoom', 'Product'],
    '@id': `${roomUrl}#room`,
    name: `${room.name} - The Aurum Luxury Collection`,
    description: room.shortDescription,
    url: roomUrl,
    image: room.images.map((img, idx) =>
      buildImageObject(
        img.src,
        `${room.name} — ${img.caption || room.stayLabel}`,
        img.alt,
        idx === 0
      )
    ),
    occupancy: {
      '@type': 'QuantitativeValue',
      maxValue: room.maxGuests,
      unitText: 'Guests',
    },
    bed: {
      '@type': 'BedDetails',
      numberOfBeds: 1,
      typeOfBed: room.bedType,
    },
    amenityFeature: room.amenities.map((a) => ({
      '@type': 'LocationFeatureSpecification',
      name: a.name,
      value: true,
    })),
    offers: {
      '@type': 'Offer',
      url: `${roomUrl}#booking`,
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      validFrom: '2026-01-01',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        priceCurrency: 'INR',
        unitCode: 'DAY',
      },
      seller: {
        '@type': 'Hotel',
        name: HOTEL_INFO.fullName,
        url: SITE_URL,
      },
    },
  };
}

export function generateGallerySchema(items?: { title: string; description: string; src: string }[]) {
  const galleryList = items || [];
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: `Photo Gallery - ${HOTEL_INFO.fullName}`,
    description:
      'Authentic property photography of Aurum Luxury Collection by Stay Pattern - Dal View: handcrafted wooden chalets, luxury cottage suites, dining hall, and panoramic Dal Lake views near Dal Lake Boulevard Road, Srinagar.',
    url: `${SITE_URL}/gallery`,
    image: galleryList.map((item, idx) =>
      buildImageObject(item.src, item.title, item.description, idx === 0)
    ),
  };
}
