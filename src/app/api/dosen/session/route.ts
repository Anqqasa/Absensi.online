import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { courseId, latitude, longitude, radius } = body;

    if (!courseId) {
      return NextResponse.json({ error: 'courseId is required' }, { status: 400 });
    }

    // Generate a unique token for QR code
    const qrToken = crypto.randomUUID().substring(0, 8).toUpperCase();
    
    // Set start and end times (e.g. 2.5 hours from now)
    const startTime = new Date();
    const endTime = new Date(startTime.getTime() + 2.5 * 60 * 60 * 1000);

    const session = await prisma.classSession.create({
      data: {
        courseId,
        date: startTime,
        startTime,
        endTime,
        qrCodeToken: qrToken,
        latitude: latitude || null,
        longitude: longitude || null,
        radius: radius || 100, // default 100 meters
        isActive: true,
      }
    });

    return NextResponse.json({ success: true, session }, { status: 201 });
  } catch (error: any) {
    console.error("Session Error:", error);
    return NextResponse.json({ error: 'Failed to start session', details: error.message }, { status: 500 });
  }
}
