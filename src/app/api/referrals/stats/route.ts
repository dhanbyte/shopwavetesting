import { NextRequest, NextResponse } from 'next/server'
import { getDatabase } from '@/lib/db'

export async function GET(request: NextRequest) {
  // Set CORS headers
  const headers = new Headers()
  headers.set('Access-Control-Allow-Origin', '*')
  headers.set('Access-Control-Allow-Methods', 'GET, OPTIONS')
  headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    
    if (!userId) {
      return new NextResponse(
        JSON.stringify({ error: 'User ID is required' }), 
        { status: 400, headers }
      )
    }
    
    const db = await getDatabase()
    
    // Get user's referral stats
    const statsDoc = await db.collection('user_data').findOne({ 
      userId, 
      type: 'referral_stats' 
    })
    
    const stats = statsDoc?.data || {
      totalReferrals: 0,
      totalSignups: 0,
      totalEarnings: 0,
      totalCoins: 0,
      usedCoins: 0,
      availableCoins: 0,
      activeReferralCodes: 0,
      referralHistory: [],
      signupHistory: []
    }
    
    // Get active referral codes count
    const referralCodes = await db.collection('user_data').findOne({ 
      userId, 
      type: 'referrals' 
    })
    
    const activeCodes = referralCodes?.data?.filter((code: any) => code.isActive) || []
    stats.activeReferralCodes = activeCodes.length
    
    // Ensure all required fields are present
    const response = {
      totalReferrals: stats.totalReferrals || 0,
      totalSignups: stats.totalSignups || 0,
      totalEarnings: stats.totalEarnings || 0,
      totalCoins: stats.totalCoins || 0,
      usedCoins: stats.usedCoins || 0,
      availableCoins: stats.availableCoins || 0,
      activeReferralCodes: stats.activeReferralCodes || 0,
      referralHistory: stats.referralHistory || [],
      signupHistory: stats.signupHistory || []
    }
    
    return new NextResponse(JSON.stringify(response), { 
      status: 200, 
      headers 
    })
    
  } catch (error) {
    console.error('Error getting referral stats:', error)
    return new NextResponse(
      JSON.stringify({ 
        error: 'Failed to fetch referral stats',
        details: error instanceof Error ? error.message : 'Unknown error'
      }), 
      { status: 500, headers }
    )
  }
}