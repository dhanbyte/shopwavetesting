import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Product from '@/models/Product';

// GET single product by ID
// PUT - update a product
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await dbConnect();
    
    const { id } = params;
    const updateData = await request.json();
    
    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).lean();
    
    if (!updatedProduct) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }
    
    const transformedProduct = {
      ...updatedProduct,
      id: updatedProduct._id.toString(),
      _id: updatedProduct._id.toString()
    };
    
    return NextResponse.json({
      success: true,
      data: transformedProduct
    });
    
  } catch (error) {
    console.error('Update product error:', error);
    return NextResponse.json(
      { error: 'Failed to update product' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request, { params }: { params: { id: string } }) {
    await dbConnect();

    try {
        const product = await Product.findById(params.id).lean();
        
        if (!product) {
            return NextResponse.json({ 
                success: false, 
                error: 'Product not found' 
            }, { status: 404 });
        }

        const transformedProduct = {
            ...product,
            id: product._id.toString(),
            _id: product._id.toString()
        };

        return NextResponse.json({ 
            success: true,
            data: transformedProduct 
        });
        
    } catch (error) {
        console.error('Error in GET /api/products/[id]:', error);
        return NextResponse.json({ 
            success: false, 
            error: 'Failed to fetch product' 
        }, { status: 500 });
    }
}

// PUT - update product
export async function PUT(request: Request, { params }: { params: { id: string } }) {
    await dbConnect();

    try {
        const updateData = await request.json();
        
        const product = await Product.findByIdAndUpdate(
            params.id, 
            updateData, 
            { new: true, runValidators: true }
        ).lean();
        
        if (!product) {
            return NextResponse.json({ 
                success: false, 
                error: 'Product not found' 
            }, { status: 404 });
        }

        const transformedProduct = {
            ...product,
            id: product._id.toString(),
            _id: product._id.toString()
        };

        return NextResponse.json({ 
            success: true,
            data: transformedProduct 
        });
        
    } catch (error) {
        console.error('Error in PUT /api/products/[id]:', error);
        return NextResponse.json({ 
            success: false, 
            error: error instanceof Error ? error.message : 'Failed to update product' 
        }, { status: 500 });
    }
}

// DELETE product
export async function DELETE(request: Request, { params }: { params: { id: string } }) {
    await dbConnect();

    try {
        const product = await Product.findByIdAndDelete(params.id);
        
        if (!product) {
            return NextResponse.json({ 
                success: false, 
                error: 'Product not found' 
            }, { status: 404 });
        }

        return NextResponse.json({ 
            success: true,
            message: 'Product deleted successfully' 
        });
        
    } catch (error) {
        console.error('Error in DELETE /api/products/[id]:', error);
        return NextResponse.json({ 
            success: false, 
            error: 'Failed to delete product' 
        }, { status: 500 });
    }
}