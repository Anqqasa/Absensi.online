"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Calendar, MapPin, QrCode, CheckCircle2, AlertCircle, X, Camera } from "lucide-react";
import { useState } from "react";

export default function MahasiswaDashboard() {
  const [showScanModal, setShowScanModal] = useState(false);
  const [showGPSModal, setShowGPSModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const courseId = '1f3fee55-0d44-4a74-ba65-c261d619a72b'; // Mocked
  const mahasiswaId = 'ad1685ab-39bb-4b68-82df-abf575ff4bea'; // Mocked

  const handleQRScan = async () => {
    const token = prompt("Masukkan 6 digit kode QR dari layar dosen:");
    if (!token) return;

    setIsProcessing(true);
    try {
      const res = await fetch('/api/mahasiswa/attend/qr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, mahasiswaId })
      });
      const data = await res.json();
      setIsProcessing(false);
      setShowScanModal(false);
      
      if (res.ok && data.success) {
        alert("Absensi QR berhasil dicatat!");
      } else {
        alert("Gagal: " + (data.error || "Unknown error"));
      }
    } catch (error) {
      console.error(error);
      setIsProcessing(false);
      alert("Terjadi kesalahan jaringan.");
    }
  };

  const handleGPSAttend = async () => {
    setIsProcessing(true);
    try {
      // Menggunakan koordinat dekat dosen (simulasi)
      const res = await fetch('/api/mahasiswa/attend/gps', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId,
          mahasiswaId,
          latitude: -6.200010, // Sangat dekat dengan Dosen
          longitude: 106.816670
        })
      });
      const data = await res.json();
      setIsProcessing(false);
      setShowGPSModal(false);

      if (res.ok && data.success) {
        alert("Absensi Lokasi berhasil dicatat! Jarak: " + data.distanceInfo.distance + "m");
      } else {
        alert("Gagal: " + (data.error || "Unknown error"));
      }
    } catch (error) {
      console.error(error);
      setIsProcessing(false);
      alert("Terjadi kesalahan jaringan.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Modals */}
      <AnimatePresence>
        {showScanModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass p-8 rounded-3xl max-w-md w-full relative"
            >
              <button onClick={() => !isProcessing && setShowScanModal(false)} className="absolute top-4 right-4 p-2 rounded-full hover:bg-foreground/10 text-foreground/50 hover:text-foreground">
                <X size={20} />
              </button>
              <h2 className="text-2xl font-bold mb-2">Scan QR Code</h2>
              <p className="text-foreground/60 mb-6 text-sm">Arahkan kamera ke layar dosen Anda.</p>
              
              <div className="w-full aspect-square bg-foreground/5 rounded-2xl border-2 border-dashed border-foreground/20 flex flex-col items-center justify-center mb-6 relative overflow-hidden">
                {isProcessing ? (
                  <div className="flex flex-col items-center text-primary">
                    <span className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
                    <p className="font-medium animate-pulse">Memverifikasi QR...</p>
                  </div>
                ) : (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/20 to-transparent h-1/2 animate-[scan_2s_ease-in-out_infinite]" />
                    <Camera size={48} className="text-foreground/20 mb-4" />
                    <button onClick={handleQRScan} className="px-6 py-2 bg-primary text-primary-foreground rounded-full font-medium shadow-md">Input Kode QR</button>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}

        {showGPSModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass p-8 rounded-3xl max-w-md w-full relative text-center"
            >
              <button onClick={() => !isProcessing && setShowGPSModal(false)} className="absolute top-4 right-4 p-2 rounded-full hover:bg-foreground/10 text-foreground/50 hover:text-foreground">
                <X size={20} />
              </button>
              
              <div className="w-20 h-20 mx-auto rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center mb-6 relative">
                {isProcessing && <div className="absolute inset-0 rounded-full border-4 border-blue-500 border-t-transparent animate-spin" />}
                <MapPin size={40} />
              </div>

              <h2 className="text-2xl font-bold mb-2">Verifikasi Lokasi</h2>
              
              {isProcessing ? (
                <p className="text-foreground/60 mb-6 text-sm animate-pulse">Sedang mencari koordinat GPS Anda...</p>
              ) : (
                <>
                  <p className="text-foreground/60 mb-6 text-sm">Pastikan Anda berada di area kampus untuk dapat melakukan absen.</p>
                  <button onClick={handleGPSAttend} className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-medium shadow-md">Verifikasi Sekarang</button>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Halo, Andi! 👋</h1>
        <p className="text-foreground/60">Fakultas Ilmu Komputer • NIM: F52123019</p>
      </div>

      {/* Quick Action Banner */}
      <div className="glass-dark rounded-3xl p-8 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-primary/20 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/20 text-green-500 text-xs font-bold uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Sesi Sedang Berlangsung
            </div>
            <h2 className="text-2xl font-bold mb-1">Kecerdasan Buatan (AI)</h2>
            <p className="text-foreground/70 flex items-center gap-2">
              <MapPin size={16} /> Lab Komputer 1 • Dosen: Prof. Budi
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <button 
              onClick={() => setShowScanModal(true)}
              className="flex-1 md:flex-none px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <QrCode size={18} /> Scan QR
            </button>
            <button 
              onClick={() => setShowGPSModal(true)}
              className="flex-1 md:flex-none px-6 py-3 rounded-xl glass hover:bg-foreground/5 font-semibold transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <MapPin size={18} /> Absen Lokasi
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Ringkasan Absensi */}
        <div className="glass rounded-3xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold">Ringkasan Kehadiran</h3>
            <select className="bg-foreground/5 border-none rounded-lg text-sm px-3 py-1 outline-none focus:ring-2 focus:ring-primary/50 text-foreground">
              <option>Semester Ini</option>
              <option>Semester Lalu</option>
            </select>
          </div>

          <div className="space-y-4">
            {[
              { label: "Hadir", count: 42, color: "text-green-500", bg: "bg-green-500" },
              { label: "Izin", count: 2, color: "text-blue-500", bg: "bg-blue-500" },
              { label: "Sakit", count: 1, color: "text-yellow-500", bg: "bg-yellow-500" },
              { label: "Alfa", count: 0, color: "text-red-500", bg: "bg-red-500" },
            ].map((stat, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-2xl hover:bg-foreground/5 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${stat.bg}`} />
                  <span className="font-medium text-foreground/80">{stat.label}</span>
                </div>
                <span className={`font-bold ${stat.color}`}>{stat.count} <span className="text-xs text-foreground/40 font-normal">Sesi</span></span>
              </div>
            ))}
          </div>
        </div>

        {/* Histori Terbaru */}
        <div className="glass rounded-3xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold">Histori Terbaru</h3>
            <button className="text-primary text-sm font-medium hover:underline">Lihat Semua</button>
          </div>

          <div className="space-y-4">
            {[
              { course: "Pemrograman Web", date: "Kemarin, 13:00", status: "Hadir", method: "Scan QR", icon: CheckCircle2, color: "text-green-500" },
              { course: "Jaringan Komputer", date: "Senin, 08:00", status: "Hadir", method: "GPS Geofencing", icon: CheckCircle2, color: "text-green-500" },
              { course: "Sistem Operasi", date: "Jumat, 10:00", status: "Izin", method: "Manual", icon: AlertCircle, color: "text-blue-500" },
            ].map((history, idx) => {
              const Icon = history.icon;
              return (
                <div key={idx} className="flex items-start gap-4 p-3 rounded-2xl hover:bg-foreground/5 transition-colors">
                  <div className={`mt-1 ${history.color}`}>
                    <Icon size={20} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{history.course}</h4>
                    <p className="text-xs text-foreground/60">{history.date} • Melalui {history.method}</p>
                  </div>
                  <span className={`text-sm font-bold ${history.color}`}>{history.status}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
