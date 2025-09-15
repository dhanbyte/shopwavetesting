import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { orderId, userId, amount } = await request.json();
    
    if (!orderId || !userId || amount === undefined) {
      return NextResponse.json(
        { error: 'Order ID, user ID, and amount are required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    
    // Check if this order has already been processed for referrals
    const existingReward = await db.collection('referral_rewards').findOne({ orderId });
    if (existingReward) {
      return NextResponse.json(
        { error: 'This order has already been processed for referrals' },
        { status: 400 }
      );
    }

    // Get the user who made the purchase
    const user = await db.collection('users').findOne({ _id: userId });
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // If the user was referred by someone, process the referral
    if (user.referredBy) {
      const referrerId = user.referredBy;
      
      // Calculate reward amount (₹5 for < ₹100, ₹10 for ≥ ₹100)
      const rewardAmount = amount < 100 ? 5 : 10;
      
      // Start a transaction
      const session = db.startSession();
      
      try {
        await session.withTransaction(async () => {
          // Add reward to referrer's balance
          await db.collection('users').updateOne(
            { _id: referrerId },
            { $inc: { referralBalance: rewardAmount } },
            { session }
          );
          
          // Record the referral reward
          await db.collection('referral_rewards').insertOne(
            {
              referrerId,
              refereeId: userId,
              orderId,
              amount: rewardAmount,
              orderAmount: amount,
              status: 'completed',
              createdAt: new Date(),
              updatedAt: new Date()
            },
            { session }
          );
          
          // Update user's referral status if this is their first purchase
          if (!user.hasMadePurchase) {
            await db.collection('users').updateOne(
              { _id: userId },
              { $set: { hasMadePurchase: true } },
              { session }
            );
          }
        });
        
        return NextResponse.json({ 
          success: true, 
          message: 'Referral processed successfully',
          rewardAmount
        });
        
      } finally {
        await session.endSession();
      }
    }
    
    // If no referrer, just return success
    return NextResponse.json({ 
      success: true, 
      message: 'No referral to process',
      rewardAmount: 0
    });
    
  } catch (error) {
    console.error('Error processing referral:', error);
    return NextResponse.json(
      { 
        error: error instanceof Error ? error.message : 'Failed to process referral',
        success: false
      },
      { status: 500 }
    );
  }
}
