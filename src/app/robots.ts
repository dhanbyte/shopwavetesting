import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/'],
        disallow: [
          '/api/',
          '/admin/',
          '/test-*',
          '/*.json$',
          '/private/',
        ],
      },
    ],
    sitemap: 'https://shopwave.social/sitemap.xml',
    host: 'https://shopwave.social',
  }
}

export const dynamic = 'force-static'