import { Metadata } from 'next'
import { generateSearchMetadata } from '@/lib/metadata'

type Props = {
  searchParams: { 
    query?: string
    category?: string
    tag?: string
  }
}

export async function generateMetadata(
  { searchParams }: Props
): Promise<Metadata> {
  return generateSearchMetadata({
    query: searchParams.query,
    category: searchParams.category,
    tag: searchParams.tag
  })
}

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}