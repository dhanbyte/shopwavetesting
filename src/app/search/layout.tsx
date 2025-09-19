import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Search Products - ShopWave',
  description: 'Search for products across our wide range of categories. Find the best deals and offers on ShopWave.',
  keywords: [
    'online shopping',
    'products',
    'best deals',
    'ShopWave',
    'ecommerce',
    'shop online'
  ],
  openGraph: {
    title: 'Search Products - ShopWave',
    description: 'Search for products across our wide range of categories. Find the best deals and offers on ShopWave.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'ShopWave',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Search Products - ShopWave',
    description: 'Search for products across our wide range of categories. Find the best deals and offers on ShopWave.'
  }
}

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}