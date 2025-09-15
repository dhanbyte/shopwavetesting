import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db/index';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    
    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    
    // Get user's referral history
    const history = await db.collection('referral_rewards')
      .find({ referrerId: userId })
      .sort({ createdAt: -1 })
      .limit(50)
      .toArray();
    
    // Convert _id to string for serialization
    const serializedHistory = history.map(item => ({
      id: item._id.toString(),
      refereeId: item.refereeId,
      orderId: item.orderId,
      amount: item.amount,
      orderAmount: item.orderAmount,
      status: item.status,
      createdAt: item.createdAt.toISOString(),
      updatedAt: item.updatedAt?.toISOString()
    }));
    
    return NextResponse.json(serializedHistory);
    
  } catch (error) {
    console.error('Error fetching referral history:', error);
    return NextResponse.json(
      { error: 'Failed to fetch referral history' },
      { status: 500 }
    );
  }
}
