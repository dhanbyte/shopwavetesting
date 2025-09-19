import { NextResponse } from 'next/server';
import dbConnect from '../../../../../lib/dbConnect';
import Order from '../../../../../models/Order';
import User from '../../../../../models/User';
import Review from '../../../../../models/Review';

export async function GET() {
  try {
    await dbConnect();

    // Get recent orders
    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    // Get recent users
    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    // Get recent reviews
    const recentReviews = await Review.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('productId', 'name')
      .populate('userId', 'name')
      .lean();

    // Format activities
    const activities = [
      ...recentOrders.map(order => ({
        id: order._id.toString(),
        type: 'order' as const,
        message: `New order #${order.orderNumber} received`,
        timestamp: order.createdAt,
        link: `/admin/orders/${order._id}`
      })),
      ...recentUsers.map(user => ({
        id: user._id.toString(),
        type: 'user' as const,
        message: `New user registered: ${user.name || user.email}`,
        timestamp: user.createdAt,
        link: `/admin/customers/${user._id}`
      })),
      ...recentReviews.map(review => ({
        id: review._id.toString(),
        type: 'review' as const,
        message: `New review for ${review.productId?.name || 'product'} by ${review.userId?.name || 'user'}`,
        timestamp: review.createdAt,
        link: `/admin/reviews/${review._id}`
      }))
    ];

    // Sort by timestamp
    activities.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    return NextResponse.json(activities.slice(0, 10)); // Return top 10 most recent activities
    
  } catch (error) {
    console.error('Error fetching activity:', error);
    return NextResponse.json(
      { error: 'Failed to fetch activity' },
      { status: 500 }
    );
  }
}
