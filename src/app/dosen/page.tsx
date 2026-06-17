"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Users, QrCode, Clock, CheckCircle2, MoreVertical, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function DosenDashboard() {
  const [activeSession, setActiveSession] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [qrToken, setQrToken] = useState("");



  const handleStartSession = async () => {
    try {
      const res = await fetch('/api/dosen/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: '1f3fee55-0d44-4a74-ba65-c261d619a72b', // Mocked seeded course
          latitude: -6.200000, // Mock Dosen coordinates
          longitude: 106.816666,
          radius: 100 // 100 meters
        })
      });
      const data = await res.json();
      
      if (res.ok && data.success) {
        setActiveSession(true);
        setQrToken(data.session.qrCodeToken);
        setShowQR(true);
      } else {
        alert("Gagal memulai sesi: " + (data.error || "Unknown error"));
      }
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan jaringan.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* QR Modal */}
      <AnimatePresence>
        {showQR && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass p-8 rounded-3xl max-w-sm w-full relative text-center"
            >
              <button onClick={() => setShowQR(false)} className="absolute top-4 right-4 p-2 rounded-full hover:bg-foreground/10 text-foreground/50 hover:text-foreground">
                <X size={20} />
              </button>
              
              <h2 className="text-2xl font-bold mb-2">Sesi Absensi Aktif</h2>
              <p className="text-foreground/60 mb-8 text-sm">Minta mahasiswa untuk memindai kode di bawah ini.</p>
              
              <div className="w-full aspect-square bg-white rounded-2xl p-4 flex flex-col items-center justify-center mb-6 relative">
                <QrCode size={200} className="text-black" />
                {/* Simulated scanning laser */}
                <div className="absolute top-0 left-0 w-full h-1 bg-green-500 opacity-50 shadow-[0_0_10px_2px_#22c55e] animate-[scan_2s_ease-in-out_infinite]" />
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-foreground/5 font-mono text-xl tracking-widest font-bold">
                {qrToken}
              </div>
              <p className="text-xs text-foreground/40 mt-3">Kode unik dihasilkan oleh sistem dan tersimpan di database.</p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Selamat Pagi, Prof. Budi!</h1>
          <p className="text-foreground/60">Berikut adalah ringkasan kelas Anda hari ini.</p>
        </div>
        <button className="px-5 py-2.5 bg-primary text-primary-foreground rounded-xl font-medium shadow-md shadow-primary/20 hover:bg-primary/90 transition-all flex items-center gap-2">
          <Clock size={18} /> Lihat Semua Jadwal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Stat Cards */}
        <div className="glass p-6 rounded-3xl">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center mb-4">
            <Users size={24} />
          </div>
          <h3 className="text-3xl font-bold mb-1">124</h3>
          <p className="text-foreground/60 text-sm">Total Mahasiswa Ajar</p>
        </div>
        
        <div className="glass p-6 rounded-3xl">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center mb-4">
            <CheckCircle2 size={24} />
          </div>
          <h3 className="text-3xl font-bold mb-1">94%</h3>
          <p className="text-foreground/60 text-sm">Rata-rata Kehadiran</p>
        </div>

        <div className="glass-dark p-6 rounded-3xl border-primary/20 relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 opacity-10">
            <QrCode size={120} />
          </div>
          <h3 className="text-xl font-bold mb-2">Sesi Aktif</h3>
          {activeSession ? (
            <div className="space-y-4 relative z-10">
              <div className="flex items-center gap-2 text-green-500 font-medium">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Kecerdasan Buatan (AI)
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setShowQR(true)}
                  className="flex-1 py-2.5 bg-foreground/10 text-foreground rounded-xl text-sm font-medium hover:bg-foreground/20 transition-colors"
                >
                  Lihat QR
                </button>
                <button 
                  onClick={() => setActiveSession(false)}
                  className="flex-1 py-2.5 bg-red-500 text-white rounded-xl text-sm font-medium hover:bg-red-600 transition-colors"
                >
                  Tutup Sesi
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4 relative z-10">
              <p className="text-foreground/60 text-sm">Tidak ada kelas yang sedang berlangsung saat ini.</p>
              <button 
                onClick={handleStartSession}
                className="w-full py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors shadow-md shadow-primary/20"
              >
                Buka Sesi Cepat
              </button>
            </div>
          )}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-6">Jadwal Hari Ini</h2>
        <div className="glass rounded-3xl overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-foreground/10 bg-foreground/5">
                <th className="py-4 px-6 font-medium text-sm text-foreground/70">Waktu</th>
                <th className="py-4 px-6 font-medium text-sm text-foreground/70">Mata Kuliah</th>
                <th className="py-4 px-6 font-medium text-sm text-foreground/70">Ruangan</th>
                <th className="py-4 px-6 font-medium text-sm text-foreground/70">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {[
                { time: "08:00 - 10:30", course: "Kecerdasan Buatan (AI)", room: "Lab Komputer 1", active: true },
                { time: "13:00 - 15:30", course: "Pemrograman Web", room: "Ruang F.201", active: false },
              ].map((schedule, idx) => (
                <tr key={idx} className="border-b border-foreground/10 last:border-0 hover:bg-foreground/[0.02] transition-colors">
                  <td className="py-4 px-6 font-medium">{schedule.time}</td>
                  <td className="py-4 px-6">
                    <p className="font-semibold">{schedule.course}</p>
                    <p className="text-sm text-foreground/50">40 Mahasiswa</p>
                  </td>
                  <td className="py-4 px-6 text-foreground/70">{schedule.room}</td>
                  <td className="py-4 px-6">
                    {schedule.active && !activeSession ? (
                      <button onClick={handleStartSession} className="px-4 py-1.5 bg-green-500/10 text-green-500 rounded-lg text-sm font-medium hover:bg-green-500/20 transition-colors">
                        Mulai Absen
                      </button>
                    ) : schedule.active && activeSession ? (
                      <span className="px-4 py-1.5 bg-blue-500/10 text-blue-500 rounded-lg text-sm font-medium">Sedang Jalan</span>
                    ) : (
                      <button className="p-2 text-foreground/50 hover:text-foreground hover:bg-foreground/10 rounded-lg transition-colors">
                        <MoreVertical size={18} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
