import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { SaveData } from '@prisma/client';
import { randomUUID } from 'crypto';

export async function POST(req: NextRequest) {
  try {
    const { data, token } = await req.json();

    const saveToken = token || randomUUID().replace(/-/g, '').substring(0, 12).toUpperCase();

    await db.saveData.upsert({
      where: { token: saveToken },
      create: { token: saveToken, data: JSON.stringify(data) },
      update: { data: JSON.stringify(data) },
    });

    return NextResponse.json({ success: true, token: saveToken });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Save failed' }, { status: 500 });
  }
}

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