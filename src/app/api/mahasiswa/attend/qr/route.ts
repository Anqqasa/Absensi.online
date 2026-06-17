import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { token, mahasiswaId } = body;

    if (!token || !mahasiswaId) {
      return NextResponse.json({ error: 'Token QR dan Mahasiswa ID diperlukan' }, { status: 400 });
    }

    // Find the active session with this token
    const session = await prisma.classSession.findUnique({
      where: { qrCodeToken: token }
    });

    if (!session || !session.isActive) {
      return NextResponse.json({ error: 'Sesi absensi tidak ditemukan atau sudah tidak aktif' }, { status: 404 });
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
        method: 'QR_CODE'
      }
    });

    return NextResponse.json({ success: true, attendance }, { status: 201 });
  } catch (error: any) {
    console.error("QR Attend Error:", error);
    return NextResponse.json({ error: 'Gagal mencatat absensi QR', details: error.message }, { status: 500 });
  }
}
