import { NextRequest, NextResponse } from 'next/server';
import { GetCount } from '@/app/info/COUNT';

const VALID_KEY = "sDHDu1h3uLPVIJGb94IFHA1hLdoHOXdSLihG0gZ9dvhJc4bCi5";

export function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const key = searchParams.get('key');

  if (key !== VALID_KEY) {
    return NextResponse.json(
      { error: 'Unauthorized: Invalid key' },
      { status: 401 }
    );
  }

  const count = GetCount();
  return NextResponse.json({
    success: true,
    count: count,
    timestamp: new Date().toISOString()
  });
}