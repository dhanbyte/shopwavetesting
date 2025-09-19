import { NextResponse } from 'next/server';
import dbConnect from '../../../../../lib/dbConnect';
import Product from '../../../../../models/Product';
import Order from '../../../../../models/Order';
import User from '../../../../../models/User';
import Review from '../../../../../models/Review';

export async function GET() {
  try {
    await dbConnect();

    // Run all database queries in parallel
    const [
      totalProducts,
      totalOrders,
      totalUsers,
      totalReviews,
      revenueResult,
      newProducts,
      lowStock
    ] = await Promise.all([
      // Total products
      Product.countDocuments({ category: { $ne: 'Ayurvedic' } }),
      
      // Total orders
      Order.countDocuments(),
      
      // Total users
      User.countDocuments(),
      
      // Total reviews
      Review.countDocuments(),
      
      // Total revenue (sum of all order totals)
      Order.aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: "$totalAmount" }
          }
        }
      ]),
      
      // New products (last 7 days)
      Product.countDocuments({
        category: { $ne: 'Ayurvedic' },
        createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
      }),
      
      // Low stock products
      Product.countDocuments({
        category: { $ne: 'Ayurvedic' },
        quantity: { $lte: 5 }
      })
    ]);

    const totalRevenue = revenueResult[0]?.total || 0;

    const stats = {
      totalProducts,
      totalOrders,
      totalUsers,
      totalRevenue,
      totalReviews,
      newProducts,
      lowStock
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