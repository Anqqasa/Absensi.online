import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getDistanceFromLatLonInMeters } from '@/lib/geo';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { courseId, mahasiswaId, latitude, longitude } = body;

    if (!courseId || !mahasiswaId || latitude === undefined || longitude === undefined) {
      return NextResponse.json({ error: 'Data kursus, mahasiswa ID, dan koordinat GPS diperlukan' }, { status: 400 });
    }

    // Find the active session for this course
    const session = await prisma.classSession.findFirst({
      where: { 
        courseId: courseId,
        isActive: true 
      }
    });

    if (!session) {
      return NextResponse.json({ error: 'Sesi absensi tidak ditemukan atau sudah ditutup oleh dosen' }, { status: 404 });
    }

    // GPS validation
    if (!session.latitude || !session.longitude || !session.radius) {
      return NextResponse.json({ error: 'Sesi ini tidak mengizinkan absensi via GPS (koordinat dosen tidak diset)' }, { status: 400 });
    }

    const distance = getDistanceFromLatLonInMeters(
      latitude, longitude,
      session.latitude, session.longitude
    );

    if (distance > session.radius) {
      return NextResponse.json({ 
        error: 'Anda berada di luar jangkauan area absensi', 
        distance: Math.round(distance), 
        maxRadius: session.radius 
      }, { status: 403 });
    }

    // Check if user already checked in
    const existingAttendance = await prisma.attendance.findUnique({
      where: {
        sessionId_mahasiswaId: {
          sessionId: session.id,
          mahasiswaId: mahasiswaId,
        }
      }
    });

    if (existingAttendance) {
      return NextResponse.json({ error: 'Anda sudah melakukan absensi untuk sesi ini' }, { status: 400 });
    }

    // Create attendance record
    const attendance = await prisma.attendance.create({
      data: {
        sessionId: session.id,
        mahasiswaId: mahasiswaId,
        status: 'HADIR',
        method: 'GPS',
        latitude: latitude,
        longitude: longitude
      }
    });

    return NextResponse.json({ 
      success: true, 
      attendance,
      distanceInfo: { distance: Math.round(distance), maxRadius: session.radius }
    }, { status: 201 });
  } catch (error: any) {
    console.error("GPS Attend Error:", error);
    return NextResponse.json({ error: 'Gagal mencatat absensi GPS', details: error.message }, { status: 500 });
  }
}
