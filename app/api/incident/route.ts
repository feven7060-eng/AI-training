import { NextRequest, NextResponse } from 'next/server';
import { SetEmail,SetPhonoe } from '@/app/info/COUNT';

export function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const phone = searchParams.get('phone');
  const email = searchParams.get('email');


  SetEmail(email);
  SetPhonoe(phone);
  return NextResponse.json({
    success: true,
    count: 0,
    timestamp: new Date().toISOString()
  });
}

export const runtime = 'nodejs';