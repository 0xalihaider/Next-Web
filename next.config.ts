import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	allowedDevOrigins: [
    "127.0.0.1",
    "192.168.1.10",
  ],
  poweredByHeader: false,
  // The design system lives inside the project, so the project folder is the root.
  turbopack: { root: import.meta.dirname },
  images: {
    // Artwork masters are WebP in public/images; browsers that accept AVIF get AVIF.
    formats: ['image/avif', 'image/webp'],
    qualities: [75],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
