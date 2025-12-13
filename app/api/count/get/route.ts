import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const VALID_KEY = "sDHDu1h3uLPVIJGb94IFHA1hLdoHOXdSLihG0gZ9dvhJc4bCi5";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const key = searchParams.get('key');

  if (key !== VALID_KEY) {
    return NextResponse.json(
      { error: 'Unauthorized: Invalid key' },
      { status: 401 }
    );
  }

  try {
    const filePath = path.join(process.cwd(), 'app/info/count.txt');
    
    try {
      const fileContent = await fs.readFile(filePath, 'utf8');
      const currentCount = parseInt(fileContent) || 0;
      
      return NextResponse.json({
        success: true,
        count: currentCount,
        timestamp: new Date().toISOString()
      });
      
    } catch (error) {
      throw error;
    }

  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}