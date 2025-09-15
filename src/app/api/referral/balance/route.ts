import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';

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
    
    // Get user's referral balance
    const userDoc = await db.collection('users').findOne({ _id: userId });
    const balance = userDoc?.referralBalance || 0;
    
    return NextResponse.json({ balance });
    
  } catch (error) {
    console.error('Error fetching referral balance:', error);
    return NextResponse.json(
      { error: 'Failed to fetch referral balance' },
      { status: 500 }
    );
  }
}
