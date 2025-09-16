
'use client'
import { create } from 'zustand'
import type { Product } from './types'
import { AYURVEDIC_PRODUCTS } from './data/ayurvedic'
import { HOME_PRODUCTS } from './data/home'
import { TECH_PRODUCTS } from './data/tech'

const ALL_SAMPLE_PRODUCTS = [...TECH_PRODUCTS, ...AYURVEDIC_PRODUCTS, ...HOME_PRODUCTS];

type ProductState = {
  products: Product[]
  isLoading: boolean
  initialized: boolean
  init: () => Promise<void>
  getProduct: (id: string) => Product | undefined
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Product>
  updateProduct: (id: string, updates: Partial<Product>) => Promise<Product | null>
  deleteProduct: (id: string) => Promise<boolean>
  searchProducts: (query: string) => Promise<Product[]>
  getProductsByCategory: (category: string) => Promise<Product[]>
  refetch: () => Promise<void>
}

export const useProductStore = create<ProductState>()((set, get) => ({
  products: [],
  isLoading: true,
  initialized: false,
  
  init: async () => {
    if (get().initialized) {
      console.log('ProductStore already initialized');
      return;
    }
    
    set({ isLoading: true });
    console.log('Initializing ProductStore...');
    
    try {
      // Fetch products from the API
      const response = await fetch('/api/products');
      const dbProducts = await response.json();
      
      // API returns products directly, not wrapped in data
      const apiProducts = Array.isArray(dbProducts) ? dbProducts : [];
      
      // Combine with static products
      const allProducts = [...apiProducts, ...TECH_PRODUCTS, ...AYURVEDIC_PRODUCTS, ...HOME_PRODUCTS];
      
      set({ products: allProducts, isLoading: false, initialized: true });
      console.log('ProductStore initialized successfully with', allProducts.length, 'products');
    } catch (error) {
      console.error("Error loading products:", error);
      // Fallback to static products if API fails
      const allProducts = [...TECH_PRODUCTS, ...AYURVEDIC_PRODUCTS, ...HOME_PRODUCTS];
      set({ products: allProducts, isLoading: false, initialized: true });
    }
  },

  getProduct: (id: string) => {
    return get().products.find(product => product.id === id);
  },

  addProduct: async (productData) => {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_APP_URL || '';
      
      // Transform the data to match the API expected format
      const apiProductData = {
        name: productData.name,
        slug: productData.slug || productData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        description: productData.description || '',
        price: {
          original: Number(productData.price_original) || 0,
          currency: productData.price_currency || '₹'
        },
        category: productData.category || 'Pooja',
        subcategory: productData.subcategory || 'Aasan and Mala',
        image: productData.extraImages?.[0] || '/images/placeholder.jpg',
        extraImages: productData.extraImages || [],
        features: productData.features || [],
        ratings: { 
          average: Number(productData.ratings_average) || 0, 
          count: Number(productData.ratings_count) || 0 
        },
        brand: productData.brand || '',
        quantity: Number(productData.quantity) || 0
      };

      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(apiProductData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to add product');
      }

      const result = await response.json();
      const newProduct = result.data;
      
      if (newProduct) {
        // Update local state with the new product
        const currentProducts = get().products;
        const updatedProducts = [...currentProducts, newProduct];
        set({ products: updatedProducts });
      }
      
      return newProduct;
    } catch (error) {
      console.error("Error adding product:", error);
      throw error;
    }
  },

  updateProduct: async (id: string, updates: Partial<Product>) => {
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update product');
      }
      
      const result = await response.json();
      const updatedProduct = result.data;
      
      if (updatedProduct) {
        const currentProducts = get().products;
        const updatedProducts = currentProducts.map(product => 
          product.id === id ? updatedProduct : product
        );
        set({ products: updatedProducts });
      }
      return updatedProduct;
    } catch (error) {
      console.error("Error updating product:", error);
      throw error;
    }
  },

  deleteProduct: async (id: string) => {
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'DELETE'
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to delete product');
      }
      
      const currentProducts = get().products;
      const filteredProducts = currentProducts.filter(product => product.id !== id);
      set({ products: filteredProducts });
      return true;
    } catch (error) {
      console.error("Error deleting product:", error);
      return false;
    }
  },

  searchProducts: async (query: string) => {
    try {
      const response = await fetch(`/api/products?search=${encodeURIComponent(query)}`);
      if (response.ok) {
        const result = await response.json();
        return Array.isArray(result) ? result : [];
      }
      return [];
    } catch (error) {
      console.error("Error searching products:", error);
      return [];
    }
  },

  getProductsByCategory: async (category: string) => {
    try {
      const response = await fetch(`/api/products?category=${encodeURIComponent(category)}`);
      if (response.ok) {
        const result = await response.json();
        return Array.isArray(result) ? result : [];
      }
      return [];
    } catch (error) {
      console.error("Error fetching products by category:", error);
      return [];
    }
  },

  refetch: async () => {
    set({ isLoading: true, initialized: false });
    await get().init();
  },
}));

// Initialize the store immediately
useProductStore.getState().init();
