import { NextResponse } from 'next/server';
import { SITE_URL } from '@/lib/seo/canonical';
import { ROOMS } from '@/data/rooms';
import { GALLERY_ITEMS } from '@/data/gallery';
import { FACILITY_CATEGORIES } from '@/data/facilities';
import { BLOG_POSTS } from '@/data/blog';

interface SitemapImageEntry {
  loc: string;
  title: string;
  caption: string;
}

interface SitemapUrlBlock {
  pageUrl: string;
  images: SitemapImageEntry[];
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function absUrl(path: string): string {
  return path.startsWith('http') ? path : `${SITE_URL}${path}`;
}

export async function GET() {
  const blocks: SitemapUrlBlock[] = [
    {
      pageUrl: SITE_URL,
      images: [
        {
          loc: absUrl('/images/hero/aurum-hero-1-desktop.webp'),
          title: 'Aurum Luxury Collection by Stay Pattern - Dal View, Srinagar',
          caption: 'Illuminated A-frame wooden chalets at twilight overlooking Dal Lake in Srinagar.',
        },
        {
          loc: absUrl('/images/hero/aurum-hero-2-desktop.webp'),
          title: 'Golden Hour Dal Lake Panorama from Aurum Terrace',
          caption: 'Panoramic sunset vistas across Dal Lake and the Srinagar valley.',
        },
        {
          loc: absUrl('/images/hero/aurum-hero-3-desktop.webp'),
          title: 'Handcrafted Timber Chalet Suite Overlooking Dal Lake',
          caption: 'Warm Kashmiri pine interiors with private balcony overlooking Dal Lake.',
        },
        {
          loc: absUrl('/images/hero/aurum-luxury-collection-dal-lake-srinagar.webp'),
          title: 'Aurum Luxury Collection Hillside Sanctuary Exterior',
          caption: 'Boutique sanctuary in close proximity to Dal Lake Boulevard Road, Srinagar.',
        },
      ],
    },
    {
      pageUrl: `${SITE_URL}/rooms`,
      images: ROOMS.map((r) => ({
        loc: absUrl(r.images[0]?.src || '/images/rooms/luxury-cottage-bedroom.webp'),
        title: `${r.name} — ${r.stayLabel}`,
        caption: r.images[0]?.alt || r.shortDescription,
      })),
    },
    ...ROOMS.map((room) => ({
      pageUrl: `${SITE_URL}/rooms/${room.slug}`,
      images: room.images.map((img) => ({
        loc: absUrl(img.src),
        title: `${room.name} — ${img.caption || room.stayLabel}`,
        caption: img.alt,
      })),
    })),
    {
      pageUrl: `${SITE_URL}/gallery`,
      images: GALLERY_ITEMS.map((item) => ({
        loc: absUrl(item.src),
        title: item.title,
        caption: item.description,
      })),
    },
    {
      pageUrl: `${SITE_URL}/facilities`,
      images: FACILITY_CATEGORIES.flatMap((cat) =>
        cat.items.map((item) => ({
          loc: absUrl(item.image),
          title: `${item.name} — ${cat.title}`,
          caption: item.description,
        }))
      ),
    },
    {
      pageUrl: `${SITE_URL}/experiences`,
      images: [
        {
          loc: absUrl('/images/destinations/dal-lake-shikara.webp'),
          title: 'Dal Lake Shikara Cruises & Floating Gardens',
          caption: 'Sunrise and sunset Shikara cruises near Dal Lake Boulevard Road, Srinagar.',
        },
        {
          loc: absUrl('/images/experience/tulip-garden-srinagar.webp'),
          title: 'Indira Gandhi Memorial Tulip Garden Srinagar',
          caption: 'Asia’s largest tulip garden along the Zabarwan foothills near Dal Lake.',
        },
        {
          loc: absUrl('/images/gallery/pari-mahal-historic-terraces.webp'),
          title: 'Pari Mahal Panoramic Terraces Overlooking Dal Lake',
          caption: 'Historic terraced Mughal monument overlooking Dal Lake in Srinagar.',
        },
        {
          loc: absUrl('/images/experience/nishat-garden-srinagar.webp'),
          title: 'Nishat Bagh Mughal Gardens Srinagar',
          caption: 'Terraced Mughal gardens facing Dal Lake minutes from The Aurum.',
        },
      ],
    },
    {
      pageUrl: `${SITE_URL}/offers`,
      images: [
        {
          loc: absUrl('/images/hero/aurum-hero-2-desktop.webp'),
          title: 'Direct Booking Privileges & Offers — Aurum Luxury Collection - Dal View',
          caption: 'Direct seasonal offers via Stay Pattern booking engine.',
        },
      ],
    },
    ...BLOG_POSTS.map((post) => ({
      pageUrl: `${SITE_URL}/blog/${post.slug}`,
      images: [
        {
          loc: absUrl(post.image),
          title: post.title,
          caption: post.alt,
        },
      ],
    })),
  ];

  const urlNodes = blocks
    .map((block) => {
      const imageTags = block.images
        .map(
          (img) => `    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
      <image:caption>${escapeXml(img.caption)}</image:caption>
    </image:image>`
        )
        .join('\n');

      return `  <url>
    <loc>${escapeXml(block.pageUrl)}</loc>
${imageTags}
  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlNodes}
</urlset>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
