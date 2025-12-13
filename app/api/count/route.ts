import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const redirectUrl = searchParams.get('redirect');

  if (!redirectUrl) {
    return NextResponse.json(
      { error: 'Missing redirect parameter' },
      { status: 400 }
    );
  }

  try {
    const filePath = path.join(process.cwd(), 'app/info/count.txt');
    
    let currentCount = 0;
    
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf8');
      currentCount = parseInt(fileContent) || 0;
    }
    
    const newCount = currentCount + 1;
    
    fs.writeFileSync(filePath, newCount.toString());
    
    return NextResponse.redirect(redirectUrl);
    
  } catch (error) {
    console.error('Error processing count:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export const runtime = 'nodejs';