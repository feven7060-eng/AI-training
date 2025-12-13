import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';

const VALID_KEY = "1234";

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
    const filePath = "../../../information/count.txt";
    
    try {
       fs.writeFileSync(filePath, "0");
      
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