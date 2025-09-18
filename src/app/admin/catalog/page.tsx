'use client'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useToast } from '@/hooks/use-toast'
import ProductCard from '@/components/ProductCard'
import { Edit, Eye, Trash2 } from 'lucide-react'

export default function CatalogPage() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const { toast } = useToast()

  const categories = ['All', 'Tech', 'Home', 'New Arrivals']

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/products')
      if (response.ok) {
        const data = await response.json()
        setProducts(data)
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to fetch products" })
    } finally {
      setIsLoading(false)
    }
  }

  const deleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return
    
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'DELETE'
      })
      
      if (response.ok) {
        setProducts(products.filter((p: any) => p.id !== id))
        toast({ title: "Success", description: "Product deleted successfully" })
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to delete product" })
    }
  }

  const filteredProducts = products.filter((product: any) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Product Catalog</h1>
        <Button onClick={fetchProducts} disabled={isLoading}>
          {isLoading ? 'Loading...' : 'Refresh'}
        </Button>
      </div>

      <div className="flex gap-4 mb-6">
        <Input
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
        
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-3 py-2 border rounded-md"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <p className="text-gray-600">
          Showing {filteredProducts.length} products
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product: any) => (
          <div key={product.id} className="relative">
            <ProductCard p={product} />
            <div className="absolute top-2 right-2 z-10 flex flex-col gap-1">
              <Button
                onClick={() => window.open(`/product/${product.slug}`, '_blank')}
                variant="outline"
                size="sm"
                className="p-2"
              >
                <Eye className="h-3 w-3" />
              </Button>
              <Button
                onClick={() => window.location.href = `/admin/products/${product.id}/edit`}
                variant="outline"
                size="sm"
                className="p-2"
              >
                <Edit className="h-3 w-3" />
              </Button>
              <Button
                onClick={() => deleteProduct(product.id)}
                variant="destructive"
                size="sm"
                className="p-2"
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && !isLoading && (
        <div className="text-center py-10">
          <p className="text-gray-500">No products found</p>
        </div>
      )}
    </div>
  )
}