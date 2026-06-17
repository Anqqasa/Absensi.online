import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    // Bersihkan data lama (opsional, hati-hati di production!)
    await prisma.attendance.deleteMany();
    await prisma.classSession.deleteMany();
    await prisma.course.deleteMany();
    await prisma.user.deleteMany();

    // 1. Buat Dosen
    const dosen = await prisma.user.create({
      data: {
        name: "Prof. Budi",
        email: "budi@kampus.ac.id",
        password: "hashed_password", // mock
        role: "DOSEN",
        identityId: "NIDN123456"
      }
    });

    // 2. Buat Mahasiswa
    const mahasiswa = await prisma.user.create({
      data: {
        name: "Andi Saputra",
        email: "andi@kampus.ac.id",
        password: "hashed_password", // mock
        role: "MAHASISWA",
        identityId: "F52123019"
      }
    });

    // 3. Buat Mata Kuliah
    const course = await prisma.course.create({
      data: {
        code: "AI101",
        name: "Kecerdasan Buatan (AI)",
        description: "Mata Kuliah Dasar AI",
        dosenId: dosen.id
      }
    });

    return NextResponse.json({ 
      success: true, 
      message: "Database berhasil di-seed!",
      data: {
        dosenId: dosen.id,
        mahasiswaId: mahasiswa.id,
        courseId: course.id
      }
    }, { status: 200 });
  } catch (error: any) {
    console.error("Seed Error:", error);
    return NextResponse.json({ error: 'Gagal melakukan seed database', details: error.message }, { status: 500 });
  }
}
