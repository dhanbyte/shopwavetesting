import { MetadataRoute } from 'next';
import dbConnect from '@/lib/dbConnect';
import Product from '@/models/Product';
import Category from '@/models/Category';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://shopwave.social';
  
  try {
    await dbConnect();

    const routes: MetadataRoute.Sitemap = [
      {
        url: baseUrl,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 1
      },
      {
        url: `${baseUrl}/search`,
        lastModified: new Date(),
        changeFrequency: 'hourly',
        priority: 0.9
      }
    ];

    // Add product pages
    const products = await Product.find({}, 'slug updatedAt').lean();
    const productPages = products.map(product => ({
      url: `${baseUrl}/product/${product.slug}`,
      lastModified: new Date(product.updatedAt),
      changeFrequency: 'daily',
      priority: 0.8
    }));

    // Add category pages
    const categories = await Category.find({}, 'slug updatedAt').lean();
    const categoryPages = categories.map(category => ({
      url: `${baseUrl}/search?category=${encodeURIComponent(category.slug)}`,
      lastModified: new Date(category.updatedAt),
      changeFrequency: 'daily',
      priority: 0.8
    }));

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
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.7
    }));

    return [...routes, ...productPages, ...categoryPages, ...staticPages];
  } catch (error) {
    console.error('Error generating sitemap:', error);
    return [
      {
        url: baseUrl,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 1
      }
    ];
  }
}
  const baseUrl = 'https://shopwave.social';
  const routes: MetadataRoute.Sitemap = [];

  try {
    await dbConnect();

    // Add base routes
    routes.push(
      {
        url: baseUrl,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 1
      },
      {
        url: `${baseUrl}/search`,
        lastModified: new Date(),
        changeFrequency: 'hourly',
        priority: 0.9
      }
    );

  const routes = [
    {
      url: 'https://shopwave.social',
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1
    },
    {
      url: 'https://shopwave.social/search',
      lastModified: new Date(),
      changeFrequency: 'hourly' as const,
      priority: 0.9
    }
  ];

  try {
    // Add product pages
    const products = await Product.find({}, 'slug updatedAt tags').lean();
    for (const product of products) {
      routes.push({
        url: `https://shopwave.social/product/${product.slug}`,
        lastModified: new Date(product.updatedAt),
        changeFrequency: 'daily' as const,
        priority: 0.8
      });
    }

    // Add category pages
    const categories = await Category.find({}, 'slug updatedAt').lean();
    for (const category of categories) {
      routes.push({
        url: `https://shopwave.social/search?category=${category.slug}`,
        lastModified: new Date(category.updatedAt),
        changeFrequency: 'daily' as const,
        priority: 0.8
      });

      // Add subcategory pages
      const subcategories = await Category.find({ parent: category._id }, 'slug').lean();
      for (const subcategory of subcategories) {
        routes.push({
          url: `https://shopwave.social/search?category=${category.slug}&subcategory=${subcategory.slug}`,
          lastModified: new Date(),
          changeFrequency: 'daily' as const,
          priority: 0.7
        });
      }
    }

    // Add static pages
    const staticPages = [
      { path: '/contact', priority: 0.6 },
      { path: '/faq', priority: 0.6 },
      { path: '/return-policy', priority: 0.5 },
      { path: '/shipping-policy', priority: 0.5 },
      { path: '/products/tech', priority: 0.8 },
      { path: '/products/home', priority: 0.8 },
      { path: '/products/ayurvedic', priority: 0.8 },
      { path: '/products/new-arrivals', priority: 0.9 },
      { path: '/products/best-sellers', priority: 0.9 },
      { path: '/products/on-sale', priority: 0.9 }
    ];

    for (const page of staticPages) {
      routes.push({
        url: `https://shopwave.social${page.path}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: page.priority
      });
    }

    // Add product tag pages
    const tags = [...new Set(products.flatMap(p => p.tags || []))];
    for (const tag of tags) {
      routes.push({
        url: `https://shopwave.social/search?tag=${encodeURIComponent(String(tag))}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.6
      });
    }

    return routes;
  } catch (error) {
    console.error('Error generating sitemap:', error);
    return routes;
  }
}

const baseUrl = 'https://shopwave.social';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await dbConnect();
  
  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/search`,
      lastModified: new Date(),
      changeFrequency: 'hourly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cart`,
      lastModified: new Date(),
      changeFrequency: 'always',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/wishlist`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/account`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/orders`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/return-policy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/shipping-policy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  try {
    // Get all products
    const products = await Product.find({}, 'slug updatedAt categories tags').lean();
    const productPages: MetadataRoute.Sitemap = products.map(product => ({
      url: `${baseUrl}/product/${product.slug}`,
      lastModified: new Date(product.updatedAt),
      changeFrequency: 'daily',
      priority: 0.8,
    }));

    // Get all categories
    const categories = await Category.find({}, 'slug updatedAt').lean();
    const categoryPages: MetadataRoute.Sitemap = categories.map(category => ({
      url: `${baseUrl}/search?category=${encodeURIComponent(category.slug)}`,
      lastModified: new Date(category.updatedAt),
      changeFrequency: 'daily',
      priority: 0.9,
    }));

    // Get all subcategories and their combinations
    const subcategoryPages: MetadataRoute.Sitemap = [];
    for (const category of categories) {
      const subcategories = await Category.find({ parent: category._id }, 'slug').lean();
      for (const subcategory of subcategories) {
        subcategoryPages.push({
          url: `${baseUrl}/search?category=${encodeURIComponent(category.slug)}&subcategory=${encodeURIComponent(subcategory.slug)}`,
          lastModified: new Date(),
          changeFrequency: 'daily',
          priority: 0.8,
        });
      }
    }

    // Special product listing pages
    const specialPages: MetadataRoute.Sitemap = [
      {
        url: `${baseUrl}/products/new-arrivals`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9,
      },
      {
        url: `${baseUrl}/products/best-sellers`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9,
      },
      {
        url: `${baseUrl}/products/on-sale`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9,
      },
      {
        url: `${baseUrl}/products/tech`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.8,
      },
      {
        url: `${baseUrl}/products/home`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.8,
      },
      {
        url: `${baseUrl}/products/ayurvedic`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.8,
      },
    ];

    // Tags/Keywords pages
    const allTags = [...new Set(products.flatMap(product => product.tags || []))];
    const tagPages: MetadataRoute.Sitemap = allTags.map(tag => ({
      url: `${baseUrl}/search?tag=${encodeURIComponent(String(tag))}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    }));

    // Combine all entries
    return [
      ...staticPages,
      ...productPages,
      ...categoryPages,
      ...subcategoryPages,
      ...specialPages,
      ...tagPages,
    ];
  } catch (error) {
    console.error('Error generating dynamic sitemap entries:', error);
    return staticPages;
  }
}

const baseUrl = 'https://shopwave.social';

async function generateSitemap(): Promise<MetadataRoute.Sitemap> {
  await dbConnect();
  
  // Static pages with their priorities
  const staticPages = [
    { url: baseUrl, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/search`, changeFrequency: 'hourly', priority: 0.9 },
    { url: `${baseUrl}/cart`, changeFrequency: 'always', priority: 0.8 },
    { url: `${baseUrl}/wishlist`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/account`, changeFrequency: 'daily', priority: 0.7 },
    { url: `${baseUrl}/orders`, changeFrequency: 'daily', priority: 0.7 },
    { url: `${baseUrl}/contact`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/faq`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/return-policy`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/shipping-policy`, changeFrequency: 'monthly', priority: 0.5 },
  ];

  try {
    // Get all products
    const products = await Product.find({}, 'slug updatedAt categories tags').lean();
    const productPages: SitemapEntry[] = products.map(product => ({
      url: `${baseUrl}/product/${product.slug}`,
      lastModified: product.updatedAt,
      changeFrequency: 'daily',
      priority: 0.8
    }));

    // Get all categories
    const categories = await Category.find({}, 'slug updatedAt').lean();
    const categoryPages: SitemapEntry[] = categories.map(category => ({
      url: `${baseUrl}/search?category=${category.slug}`,
      lastModified: category.updatedAt,
      changeFrequency: 'daily',
      priority: 0.9
    }));

    // Get all subcategories and their combinations
    const subcategoryPages: SitemapEntry[] = [];
    for (const category of categories) {
      const subcategories = await Category.find({ parent: category._id }, 'slug').lean();
      for (const subcategory of subcategories) {
        subcategoryPages.push({
          url: `${baseUrl}/search?category=${category.slug}&subcategory=${subcategory.slug}`,
          changeFrequency: 'daily',
          priority: 0.8
        });
      }
    }

    // Special product listing pages
    const specialPages: SitemapEntry[] = [
      { url: `${baseUrl}/products/new-arrivals`, changeFrequency: 'daily', priority: 0.9 },
      { url: `${baseUrl}/products/best-sellers`, changeFrequency: 'daily', priority: 0.9 },
      { url: `${baseUrl}/products/on-sale`, changeFrequency: 'daily', priority: 0.9 },
      { url: `${baseUrl}/products/tech`, changeFrequency: 'daily', priority: 0.8 },
      { url: `${baseUrl}/products/home`, changeFrequency: 'daily', priority: 0.8 },
      { url: `${baseUrl}/products/ayurvedic`, changeFrequency: 'daily', priority: 0.8 },
    ];

    // Tags/Keywords pages
    const allTags = [...new Set(products.flatMap(product => product.tags || []))];
    const tagPages: SitemapEntry[] = allTags.map(tag => ({
      url: `${baseUrl}/search?tag=${encodeURIComponent(tag)}`,
      changeFrequency: 'weekly',
      priority: 0.7
    }));

    return [
      ...staticPages,
      ...productPages,
      ...categoryPages,
      ...subcategoryPages,
      ...specialPages,
      ...tagPages
    ];
  } catch (error) {
    console.error('Error generating dynamic sitemap entries:', error);
    return staticPages;
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    return await generateSitemap();
  } catch (error) {
    console.error('Error generating sitemap:', error);
    // Return basic sitemap in case of error
    return [
      { url: baseUrl, lastModified: new Date() }
    ];
  }
}
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/return-policy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ]
}

export const dynamic = 'force-static'