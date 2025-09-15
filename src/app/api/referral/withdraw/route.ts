import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request: NextRequest) {
  try {
    const { userId, amount, paymentMethod, accountDetails } = await request.json();
    
    if (!userId || !amount || !paymentMethod || !accountDetails) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const withdrawalId = `wd_${uuidv4().substring(0, 8)}`;
    
    // Start a transaction
    const session = await db.startSession();
    
    try {
      await session.withTransaction(async () => {
        // Get user's current balance
        const user = await db.collection('users').findOne(
          { _id: userId },
          { session }
        );
        
        if (!user) {
          throw new Error('User not found');
        }
        
        const currentBalance = user.referralBalance || 0;
        
        if (amount > currentBalance) {
          throw new Error('Insufficient balance');
        }
        
        if (amount < 100) {
          throw new Error('Minimum withdrawal amount is ₹100');
        }
        
        // Deduct from balance
        await db.collection('users').updateOne(
          { _id: userId },
          { 
            $inc: { 
              referralBalance: -amount,
              totalWithdrawn: amount 
            } 
          },
          { session }
        );
        
        // Record the withdrawal
        await db.collection('withdrawals').insertOne(
          {
            withdrawalId,
            userId,
            userEmail: user.email || user.emailAddress,
            userName: user.name || user.displayName || 'User',
            amount: Number(amount),
            paymentMethod,
            accountDetails,
            status: 'pending',
            createdAt: new Date(),
            updatedAt: new Date()
          },
          { session }
        );
      });
      
      return NextResponse.json({ 
        success: true,
        withdrawalId,
        message: 'Withdrawal request submitted successfully.'
      });
      
    } catch (error: any) {
      console.error('Withdrawal error:', error);
      return NextResponse.json(
        { 
          success: false,
          error: error.message || 'Failed to process withdrawal',
          withdrawalId: null
        },
        { status: 400 }
      );
    } finally {
      await session.endSession();
    }
    
  } catch (error) {
    console.error('Withdrawal error:', error);
    return NextResponse.json(
      { 
        error: error instanceof Error ? error.message : 'Failed to process withdrawal',
        success: false
      },
      { status: 500 }
    );
  }
}
