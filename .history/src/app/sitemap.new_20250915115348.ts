import { MetadataRoute } from 'next';
import dbConnect from '@/lib/dbConnect';
import Product from '@/models/Product';
import Category from '@/models/Category';

const BASE_URL = 'https://shopwave.social';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    await dbConnect();

    const routes: MetadataRoute.Sitemap = [
      {
        url: BASE_URL,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 1
      },
      {
        url: `${BASE_URL}/search`,
        lastModified: new Date(),
        changeFrequency: 'hourly',
        priority: 0.9
      }
    ];

    // Add product pages
    const products = await Product.find({}, 'slug updatedAt').lean();
    const productPages = products.map(product => ({
      url: `${BASE_URL}/product/${product.slug}`,
      lastModified: new Date(product.updatedAt),
      changeFrequency: 'daily',
      priority: 0.8
    } as const));

    // Add category pages
    const categories = await Category.find({}, 'slug updatedAt').lean();
    const categoryPages = categories.map(category => ({
      url: `${BASE_URL}/search?category=${encodeURIComponent(category.slug)}`,
      lastModified: new Date(category.updatedAt),
      changeFrequency: 'daily',
      priority: 0.8
    } as const));

    // Add static pages
    const staticPages = [
      '/contact',
      '/faq',
      '/return-policy',
      '/shipping-policy',
      '/products/tech',
      '/products/home',
      '/products/ayurvedic',
      '/products/new-arrivals',
      '/products/best-sellers',
      '/products/on-sale'
    ].map(path => ({
      url: `${BASE_URL}${path}`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.7
    } as const));

    return [...routes, ...productPages, ...categoryPages, ...staticPages];
  } catch (error) {
    console.error('Error generating sitemap:', error);
    return [
      {
        url: BASE_URL,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 1
      }
    ];
  }
}