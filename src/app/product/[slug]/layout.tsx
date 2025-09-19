import { Metadata } from 'next'
import dbConnect from '@/lib/dbConnect'
import Product from '@/models/Product'
import { generateProductMetadata } from '@/lib/metadata'

type Props = {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { slug } = await params;
  await dbConnect()
  
  // Fetch product data
  const product = await Product.findOne({ slug }).lean()
  
  if (!product) {
    return {
      title: 'Product Not Found | ShopWave',
      description: 'The requested product could not be found.',
    }
  }

  // Generate metadata using our utility function
  return generateProductMetadata({
    name: product.name,
    description: product.description,
    image: product.image,
    price: product.price?.original || 0,
    category: product.category,
    tags: product.tags
  })
}

export default function ProductLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}