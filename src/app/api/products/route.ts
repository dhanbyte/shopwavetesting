import { NextResponse } from 'next/server';
import { TECH_PRODUCTS } from '@/lib/data/tech';
import { HOME_PRODUCTS } from '@/lib/data/home';

type Product = {
    id: string;
    name: string;
    description: string;
    price: { original: number; discounted: number; currency: string };
    category: string;
    subcategory: string;
    image: string;
    extraImages: string[];
    features: string[];
    ratings: { average: number; count: number };
};

// GET all products with filtering support
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const categoryParam = searchParams.get('category');
        const searchParam = searchParams.get('search');
        const categoryLower = categoryParam?.toLowerCase();
        const searchLower = searchParam?.toLowerCase();

        // Combine all products
        let products = [...TECH_PRODUCTS, ...HOME_PRODUCTS];

        // Apply filters if any
        if (categoryLower) {
            products = products.filter(p => 
                p.category.toLowerCase() === categoryLower
            );
        }
        
        if (searchLower) {
            products = products.filter(p => 
                p.name.toLowerCase().includes(searchLower) ||
                (p.description && p.description.toLowerCase().includes(searchLower))
            );
        }

        return NextResponse.json({ 
            success: true,
            data: products,
            count: products.length,
            sources: {
                json: products.length
            }
        });
        
    } catch (error) {
        console.error('Error in GET /api/products:', error);
        return NextResponse.json({ 
            success: false, 
            error: 'Failed to fetch products' 
        }, { status: 500 });
    }
}

// POST - create a new product (stub implementation)
export async function POST(request: Request) {
    try {
        const productData = await request.json();
        
        // Validate required fields
        if (!productData.name || !productData.price?.original || !productData.category) {
            return NextResponse.json(
                { error: 'Missing required fields: name, price.original, category' },
                { status: 400 }
            );
        }

        // This is a stub - in a real app, you would save to a database here
        return NextResponse.json({ 
            success: true,
            message: 'Product creation endpoint is in read-only mode',
            data: productData
        }, { status: 200 });
        
    } catch (error) {
        console.error('Error in POST /api/products:', error);
        return NextResponse.json({ 
            success: false, 
            error: 'Failed to create product' 
        }, { status: 500 });
    }
}