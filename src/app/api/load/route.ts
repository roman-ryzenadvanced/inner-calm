import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { SaveData } from '@prisma/client';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const token = searchParams.get('token');

    if (!token) {
      return NextResponse.json({ success: false, error: 'Token required' }, { status: 400 });
    }

    const record: SaveData | null = await db.saveData.findUnique({ where: { token } });

    if (!record) {
      return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: JSON.parse(record.data) });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Load failed' }, { status: 500 });
  }
}