import { Metadata } from 'next'
import { headers } from 'next/headers'

interface SearchParams {
  q?: string | string[]
  category?: string | string[]
  [key: string]: string | string[] | undefined
}

interface Props {
  searchParams?: SearchParams
}

export async function generateMetadata({ searchParams = {} }: Props): Promise<Metadata> {
  const query = searchParams?.q
  const category = searchParams?.category
  
  let title = 'Search Products - ShopWave'
  let description = 'Search for products across our wide range of categories. Find the best deals and offers on ShopWave.'
  
  if (query) {
    const searchQuery = Array.isArray(query) ? query[0] : query
    title = `Search Results for "${searchQuery}" - ShopWave`
    description = `Find the best products matching "${searchQuery}" on ShopWave. Browse our collection and enjoy great deals!`
  } 
  
  if (category) {
    const formattedCategory = String(category).split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ')
    
    title = query 
      ? `${formattedCategory} - Search Results for "${query}" - ShopWave`
      : `Shop ${formattedCategory} - Best Deals & Offers - ShopWave`
      
    description = query
      ? `Find the best ${formattedCategory} products matching "${query}". Shop now for exclusive deals!`
      : `Explore our wide range of ${formattedCategory} products. Best prices, great deals, and fast delivery across India.`
  }

  return {
    title,
    description,
    keywords: [
      query ? `buy ${query} online` : 'online shopping',
      ...(category ? [String(category)] : ['products']),
      'best deals',
      'ShopWave',
      'ecommerce',
      'shop online'
    ],
    openGraph: {
      title,
      description,
      type: 'website',
      locale: 'en_IN',
      siteName: 'ShopWave',
      url: `https://shopwave.in/search${query ? `?q=${encodeURIComponent(String(query))}` : ''}${category ? `${query ? '&' : '?'}category=${encodeURIComponent(String(category))}` : ''}`
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description
    },
    alternates: {
      canonical: `https://shopwave.in/search${query ? `?q=${encodeURIComponent(String(query))}` : ''}${category ? `${query ? '&' : '?'}category=${encodeURIComponent(String(category))}` : ''}`
    }
  }
}

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}