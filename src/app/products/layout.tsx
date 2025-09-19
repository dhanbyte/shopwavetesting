import { Metadata } from 'next'

type Props = {
  children: React.ReactNode
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  // Decode the category ID from URL
  const categoryId = decodeURIComponent(id)
  
  // Format the category name for display (replace hyphens with spaces and capitalize)
  const formattedCategory = categoryId
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  return {
    title: `${formattedCategory} - ShopWave - Best Deals on ${formattedCategory}`,
    description: `Shop the best ${formattedCategory} collection at ShopWave. Find great deals, discounts, and offers on ${formattedCategory} products. Free shipping on orders above ₹499.`,
    keywords: [
      formattedCategory,
      `buy ${formattedCategory} online`,
      `${formattedCategory} price`,
      `best ${formattedCategory} deals`,
      'ShopWave',
      'online shopping',
      'ecommerce'
    ],
    openGraph: {
      title: `${formattedCategory} - ShopWave`,
      description: `Explore our wide range of ${formattedCategory} products at the best prices. Free shipping on orders above ₹499.`,
      type: 'website',
      locale: 'en_IN',
      siteName: 'ShopWave',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${formattedCategory} - ShopWave`,
      description: `Find the best deals on ${formattedCategory} at ShopWave. Shop now for exclusive offers!`,
    },
    alternates: {
      canonical: `https://shopwave.in/products/${categoryId}`,
    },
  }
}

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return children
}
