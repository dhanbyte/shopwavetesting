'use client';

import { useState, useEffect } from 'react';
import type { Product } from '@/lib/types';
import { useProductStore } from '@/lib/productStore';
import ProductCard from './ProductCard';

type Category = 'home' | 'tech' | 'ayurvedic';

export default function CategoryProducts({ category }: { category: Category }) {
  const store = useProductStore();
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!store.initialized) {
      console.log('Initializing product store...');
      store.init();
    }
  }, [store]);

  useEffect(() => {
    if (store.products.length > 0) {
      console.log(`Filtering ${store.products.length} products for ${category} category`);
      const categoryProducts = store.products.filter(p => 
        p.category.toLowerCase() === category.toLowerCase()
      );
      console.log(`Found ${categoryProducts.length} ${category} products`);
      setFilteredProducts(categoryProducts);
    }
  }, [store.products, category]);

  if (store.isLoading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-gray-600">
          <div className="animate-spin h-5 w-5 mr-3 border-2 border-gray-600 rounded-full border-t-transparent inline-block"></div>
          Loading {category} products...
        </div>
      </div>
    );
  }

  if (filteredProducts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="text-gray-600">No products found in {category} category</div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {filteredProducts.map(product => (
        <ProductCard key={product.id} p={product} />
      ))}
    </div>
  );
}
}
  }, [category]);

  if (loading) return (
    <div className="flex justify-center items-center py-8">
      <div className="text-gray-600">Loading {category} products...</div>
    </div>
  );

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="text-gray-500 mb-4">
          <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No {category} products available</h3>
          <p className="text-gray-500">Check back later for new products in this category.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {products.map(product => (
        <ProductCard key={product.id} p={product} />
      ))}
    </div>
  );
}