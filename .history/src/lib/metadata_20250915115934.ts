import { Metadata } from 'next';

interface ProductMetadata {
  name: string;
  description: string;
  image?: string;
  price: number;
  category?: string;
  tags?: string[];
}

export function generateProductMetadata(product: ProductMetadata): Metadata {
  const title = `${product.name} | ShopWave`;
  const description = product.description.slice(0, 160); // First 160 chars for meta description

  return {
    title,
    description,
    keywords: [
      product.name,
      product.category,
      ...(product.tags || []),
      'ShopWave',
      'online shopping',
      'India'
    ].filter(Boolean).join(', '),
    openGraph: {
      title,
      description,
      images: product.image ? [{ url: product.image }] : undefined,
      type: 'website',
      siteName: 'ShopWave',
      properties: {
        'product:price:amount': String(product.price),
        'product:price:currency': 'INR'
      }
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: product.image ? [product.image] : undefined,
    },
    other: {
      'product:price:amount': String(product.price),
      'product:price:currency': 'INR',
    }
  };
}

interface CategoryMetadata {
  name: string;
  description?: string;
  image?: string;
  productCount: number;
}

export function generateCategoryMetadata(category: CategoryMetadata): Metadata {
  const title = `${category.name} - Shop Online at ShopWave`;
  const description = category.description || 
    `Explore our collection of ${category.productCount}+ ${category.name} products at ShopWave. Best prices, genuine products, fast delivery across India.`;

  return {
    title,
    description: description.slice(0, 160),
    keywords: [
      category.name,
      'ShopWave',
      'online shopping',
      'best prices',
      'genuine products',
      'fast delivery',
      'India'
    ].join(', '),
    openGraph: {
      title,
      description,
      images: category.image ? [{ url: category.image }] : undefined,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: category.image ? [category.image] : undefined,
    },
  };
}

export function generateSearchMetadata(params: { 
  query?: string, 
  category?: string, 
  tag?: string 
}): Metadata {
  const { query, category, tag } = params;
  let title = 'Search';
  let description = 'Search products on ShopWave';

  if (query) {
    title = `${query} - Search Results | ShopWave`;
    description = `Search results for "${query}" at ShopWave. Find the best products at great prices.`;
  } else if (category) {
    title = `${category} Products | ShopWave`;
    description = `Shop ${category} products online at ShopWave. Best prices and fast delivery across India.`;
  } else if (tag) {
    title = `${tag} Products | ShopWave`;
    description = `Explore ${tag} products at ShopWave. Quality products at best prices.`;
  }

  return {
    title,
    description,
    keywords: [
      query,
      category,
      tag,
      'ShopWave',
      'online shopping',
      'India'
    ].filter(Boolean).join(', '),
    openGraph: {
      title,
      description,
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
  };
}