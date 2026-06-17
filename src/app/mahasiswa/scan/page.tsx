"use client";

import { motion } from "framer-motion";
import { Camera, QrCode, CheckCircle2, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";

export default function ScanQRPage() {
  const [isScanning, setIsScanning] = useState(true);
  const [result, setResult] = useState<"success" | "error" | null>(null);

  useEffect(() => {
    // Simulasi scanning selama 4 detik
    if (isScanning) {
      const timer = setTimeout(() => {
        setIsScanning(false);
        setResult("success");
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [isScanning]);

  return (
    <div className="max-w-3xl mx-auto flex flex-col h-[calc(100vh-8rem)]">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Scan QR Absensi</h1>
        <p className="text-foreground/60">Arahkan kamera ke QR Code yang ditampilkan oleh dosen di layar depan kelas.</p>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center">
        {isScanning ? (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-sm aspect-square glass-dark rounded-3xl border-2 border-primary/30 relative overflow-hidden flex flex-col items-center justify-center"
          >
            {/* Garis scan animasi */}
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-transparent via-primary/20 to-primary/40 border-b border-primary shadow-[0_0_15px_rgba(59,130,246,0.5)] animate-[scan_2s_ease-in-out_infinite]" />
            
            {/* Corner markers */}
            <div className="absolute top-6 left-6 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-lg" />
            <div className="absolute top-6 right-6 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-lg" />
            <div className="absolute bottom-6 left-6 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-lg" />
            <div className="absolute bottom-6 right-6 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-lg" />

            <Camera size={48} className="text-foreground/20 mb-4" />
            <p className="font-medium animate-pulse text-foreground/50">Memindai...</p>
          </motion.div>
        ) : result === "success" ? (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass rounded-3xl p-10 text-center max-w-sm w-full"
          >
            <div className="w-20 h-20 mx-auto rounded-full bg-green-500/10 text-green-500 flex items-center justify-center mb-6">
              <CheckCircle2 size={40} />
            </div>
            <h2 className="text-2xl font-bold mb-2">Absen Berhasil!</h2>
            <p className="text-foreground/60 mb-8">Anda telah tercatat hadir pada sesi mata kuliah Kecerdasan Buatan (AI).</p>
            <button 
              onClick={() => { setIsScanning(true); setResult(null); }}
              className="w-full py-3 bg-foreground/5 hover:bg-foreground/10 rounded-xl font-medium transition-colors"
            >
              Scan Ulang
            </button>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass rounded-3xl p-10 text-center max-w-sm w-full"
          >
            <div className="w-20 h-20 mx-auto rounded-full bg-red-500/10 text-red-500 flex items-center justify-center mb-6">
              <AlertCircle size={40} />
            </div>
            <h2 className="text-2xl font-bold mb-2">QR Code Tidak Valid</h2>
            <p className="text-foreground/60 mb-8">Pastikan Anda memindai QR Code yang benar dan masih aktif.</p>
            <button 
              onClick={() => { setIsScanning(true); setResult(null); }}
              className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-medium shadow-md shadow-primary/20"
            >
              Coba Lagi
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
