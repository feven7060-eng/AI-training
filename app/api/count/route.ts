import { NextRequest, NextResponse } from 'next/server';
import { IncrementCount } from '@/app/info/COUNT';

export function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const redirectUrl = searchParams.get('redirect');

  if (!redirectUrl) {
    return NextResponse.json(
      { error: 'Missing redirect parameter' },
      { status: 400 }
    );
  }

  IncrementCount();
  return NextResponse.redirect(redirectUrl);
}

export const runtime = 'nodejs';