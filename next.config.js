/** @type {import('next').NextConfig} */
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
    }
    return config
  },
  images: {
    domains: ['ik.imagekit.io', 'images.unsplash.com'],
    unoptimized: true
  }
}

module.exports = nextConfig