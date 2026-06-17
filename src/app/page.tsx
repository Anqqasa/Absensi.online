"use client";

import { motion } from "framer-motion";
import { QrCode, MapPin, Hand, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const }
    }
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center min-h-screen p-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/20 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        className="max-w-5xl w-full z-10 flex flex-col items-center text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark mb-8">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-sm font-medium tracking-wide">Sistem Terintegrasi v1.0</span>
        </motion.div>

        <motion.h1 
          variants={itemVariants}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-br from-foreground to-foreground/50 bg-clip-text text-transparent"
        >
          Absensi Kampus <br className="hidden md:block" /> Masa Depan.
        </motion.h1>

        <motion.p 
          variants={itemVariants}
          className="text-lg md:text-xl text-foreground/70 max-w-2xl mb-12"
        >
          Platform presensi mahasiswa modern yang mendukung tiga pilar utama: scan QR dinamis, pelacakan lokasi berbasis GPS, dan validasi manual oleh dosen.
        </motion.p>

        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-12">
          {/* Card 1 */}
          <div className="flex flex-col items-center p-8 rounded-3xl glass hover:-translate-y-2 transition-transform duration-300">
            <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 text-blue-500">
              <QrCode size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Scan QR</h3>
            <p className="text-foreground/60 text-sm">Absen seketika menggunakan pemindaian QR Code yang berubah secara dinamis di kelas.</p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-center p-8 rounded-3xl glass hover:-translate-y-2 transition-transform duration-300">
            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-6 text-purple-500">
              <MapPin size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Geofencing</h3>
            <p className="text-foreground/60 text-sm">Pastikan mahasiswa benar-benar hadir di area kampus melalui validasi GPS.</p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-center p-8 rounded-3xl glass hover:-translate-y-2 transition-transform duration-300">
            <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center mb-6 text-green-500">
              <Hand size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Manual Check</h3>
            <p className="text-foreground/60 text-sm">Fleksibilitas penuh bagi dosen untuk memanggil nama dan mencentang kehadiran secara manual.</p>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
          <Link href="/login" className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
            Masuk Sekarang <ArrowRight size={20} />
          </Link>
          <button className="px-8 py-4 rounded-full glass font-semibold flex items-center justify-center hover:bg-foreground/5 transition-colors">
            Pelajari Lebih Lanjut
          </button>
        </motion.div>
      </motion.div>
    </main>
  );
}
