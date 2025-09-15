import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';
import { getDatabase } from '@/lib/db';

export async function handleReferralTracking(request: NextRequest) {
  const url = new URL(request.url);
  
  // Handle referral link visits
  if (url.pathname === '/auth/register') {
    const refCode = url.searchParams.get('ref');
    if (refCode) {
      const response = NextResponse.next();
      // Store the referral code in a cookie that expires in 7 days
      response.cookies.set('ref_code', refCode, {
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
      });
      return response;
    }
  }
  
  return NextResponse.next();
}
