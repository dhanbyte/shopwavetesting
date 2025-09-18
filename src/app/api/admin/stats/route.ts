import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Product from '@/models/Product';

export async function GET() {
  try {
    await dbConnect();

    const totalProducts = await Product.countDocuments({
      category: { $ne: 'Ayurvedic' }
    });

    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const newProducts = await Product.countDocuments({
      category: { $ne: 'Ayurvedic' },
      createdAt: { $gte: sevenDaysAgo }
    });

    const lowStock = await Product.countDocuments({
      category: { $ne: 'Ayurvedic' },
      quantity: { $lte: 5 }
    });

    const stats = {
      totalProducts,
      newProducts,
      lowStock,
      totalOrders: 0,
      totalUsers: 0,
      totalRevenue: 0
    };

    return NextResponse.json(stats);
    
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}