/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ['lucide-react', 'react-icons', 'framer-motion'],
  },
  webpack: (config, { dev }) => {
    if (dev && process.platform === 'win32') {
      // Disable Webpack disk packfile caching in development on Windows only
      config.cache = false;
    }
    return config;
  },
  images: {
    unoptimized: true,
    formats: ['image/webp'],
    minimumCacheTTL: 2592000,
    deviceSizes: [360, 480, 640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [64, 128, 256, 384],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'hg-static.hyperguest.com',
      },
      {
        protocol: 'https',
        hostname: 'wrjxnelcpxhfnesrzqpr.supabase.co',
      },
      {
        protocol: 'https',
        hostname: 'www.staypattern.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
