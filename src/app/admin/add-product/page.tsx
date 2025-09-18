'use client'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import { useRouter } from 'next/navigation'

export default function AddProductPage() {
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    category: 'Tech',
    subcategory: '',
    description: '',
    originalPrice: '',
    discountedPrice: '',
    quantity: '',
    image: '',
    extraImages: '',
    features: '',
    sku: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  const categories = {
    'Tech': ['Mobile Accessories', 'Audio & Headphones', 'Lighting & LED', 'Computer Accessories', 'Power & Cables', 'Fans & Cooling'],
    'Home': ['Kitchenware', 'Puja-Essentials', 'Bathroom-Accessories'],
    'New Arrivals': ['Best Selling', 'Diwali Special', 'Gifts', 'Navratri', 'Pooja Essentials', 'Fragrance']
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const productData = {
        name: formData.name,
        brand: formData.brand,
        category: formData.category,
        subcategory: formData.subcategory,
        description: formData.description,
        slug: formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        price: {
          original: parseInt(formData.originalPrice),
          discounted: formData.discountedPrice ? parseInt(formData.discountedPrice) : undefined,
          currency: '₹'
        },
        quantity: parseInt(formData.quantity),
        image: formData.image,
        extraImages: formData.extraImages ? formData.extraImages.split(',').map(url => url.trim()) : [],
        features: formData.features ? formData.features.split(',').map(f => f.trim()) : [],
        sku: formData.sku,
        ratings: { average: 0, count: 0 },
        taxPercent: 18,
        specifications: { "Country of Origin": "India" }
      }

      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      })

      const result = await response.json()

      if (response.ok) {
        toast({ 
          title: "Success", 
          description: "Product added successfully!" 
        })
        router.push('/admin/catalog')
      } else {
        toast({ 
          title: "Error", 
          description: result.error || 'Failed to add product' 
        })
      }
    } catch (error) {
      toast({ 
        title: "Error", 
        description: "Failed to add product" 
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Add New Product</h1>
      
      <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Product Name *</label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Brand</label>
            <Input
              value={formData.brand}
              onChange={(e) => setFormData({...formData, brand: e.target.value})}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Category *</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value, subcategory: ''})}
              className="w-full px-3 py-2 border rounded-md"
              required
            >
              {Object.keys(categories).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Subcategory</label>
            <select
              value={formData.subcategory}
              onChange={(e) => setFormData({...formData, subcategory: e.target.value})}
              className="w-full px-3 py-2 border rounded-md"
            >
              <option value="">Select Subcategory</option>
              {categories[formData.category as keyof typeof categories]?.map(sub => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Description *</label>
          <Textarea
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            rows={4}
            required
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Original Price *</label>
            <Input
              type="number"
              value={formData.originalPrice}
              onChange={(e) => setFormData({...formData, originalPrice: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Discounted Price</label>
            <Input
              type="number"
              value={formData.discountedPrice}
              onChange={(e) => setFormData({...formData, discountedPrice: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Quantity *</label>
            <Input
              type="number"
              value={formData.quantity}
              onChange={(e) => setFormData({...formData, quantity: e.target.value})}
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Main Image URL *</label>
          <Input
            value={formData.image}
            onChange={(e) => setFormData({...formData, image: e.target.value})}
            placeholder="https://example.com/image.jpg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Extra Images (comma separated)</label>
          <Input
            value={formData.extraImages}
            onChange={(e) => setFormData({...formData, extraImages: e.target.value})}
            placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Features (comma separated)</label>
          <Input
            value={formData.features}
            onChange={(e) => setFormData({...formData, features: e.target.value})}
            placeholder="Feature 1, Feature 2, Feature 3"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">SKU</label>
          <Input
            value={formData.sku}
            onChange={(e) => setFormData({...formData, sku: e.target.value})}
            placeholder="PROD_001"
          />
        </div>

        <div className="flex gap-4">
          <Button type="submit" disabled={isLoading} className="flex-1">
            {isLoading ? 'Adding Product...' : 'Add Product'}
          </Button>
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}