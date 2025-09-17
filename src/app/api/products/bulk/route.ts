import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Product from '@/models/Product';

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    
    const products = await request.json();
    
    // Validate that products is an array
    if (!Array.isArray(products)) {
      return NextResponse.json(
        { error: 'Request body must be an array of products' },
        { status: 400 }
      );
    }

    // Insert products in bulk
    const result = await Product.insertMany(products, { ordered: false });
    
    return NextResponse.json({
      success: true,
      message: `Successfully added ${result.length} products`,
      insertedCount: result.length
    });

  } catch (error: any) {
    console.error('Bulk product creation error:', error);
    
    if (error.code === 11000) {
      return NextResponse.json(
        { error: 'Duplicate product found. Some products may have been added.' },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to add products', details: error.message },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ message: 'Use POST method to bulk add products' });
}