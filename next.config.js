/** @type {import('next').NextConfig} */
const path = require('path');

const nextConfig = {
  experimental: {
    optimizePackageImports: ['@clerk/nextjs']
  },
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      net: false,
      tls: false,
    };
    
    // Add path aliases
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(__dirname, './src'),
      '@/lib': path.resolve(__dirname, './src/lib'),
      '@/models': path.resolve(__dirname, './src/models'),
    };
    
    return config;
  },
  images: {
    domains: ['ik.imagekit.io', 'images.unsplash.com'],
    unoptimized: true
  },
  // Enable TypeScript path aliases
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    // !! WARN !!
    ignoreBuildErrors: true,
  },
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  }
};

module.exports = nextConfig;