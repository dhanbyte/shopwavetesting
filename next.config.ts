import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  outputFileTracingRoot: __dirname,
  allowedDevOrigins: ['192.168.1.5:3000'],
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  experimental: {
    serverActions: {
      allowedOrigins: ['localhost:3000', '*.vercel.app', 'shopwave.social', '*.shopwave.social']
    }
  },
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
      }
    }
    return config
  },
  images: {
    // List of allowed domains for image optimization
    domains: [
      'images.unsplash.com',
      'source.unsplash.com',
      'ik.imagekit.io',
      'ashramestore.com',
      'via.placeholder.com',
      'www.shopwave.social'
    ],
    // Remote patterns for more specific control
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Allow all domains (be cautious with this in production)
      },
    ],
    // Performance optimizations
    minimumCacheTTL: 60 * 60 * 24 * 7, // 1 week cache
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
    imageSizes: [64, 96, 128, 256, 384, 512],
    formats: ['image/webp'], // Using only webp for better compatibility
    // Disable optimization in development for faster builds
    unoptimized: process.env.NODE_ENV === 'development',
    // Security settings
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self' https: data:; img-src * 'self' data: https:; media-src * 'self' data: https:;"
  },
  env: {
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || 'pk_test_Y2xlcmsuaW5jbHVkZWQua2F0eWRpZC05Mi5sY2wuZGV2JA'
  }
}

export default nextConfig