"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, CheckCircle2, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";

export default function LokasiPage() {
  const [status, setStatus] = useState<"idle" | "locating" | "verifying" | "success" | "error">("idle");

  const startGeofence = () => {
    setStatus("locating");
    setTimeout(() => {
      setStatus("verifying");
      setTimeout(() => {
        setStatus("success");
      }, 2000);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Absen Lokasi (GPS)</h1>
        <p className="text-foreground/60">Sistem akan memverifikasi apakah Anda berada di dalam radius area kampus.</p>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Peta Mockup */}
        <div className="glass-dark rounded-3xl overflow-hidden relative border border-foreground/10 h-[400px] lg:h-auto">
          {/* Mock Map Background */}
          <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=-6.2088,106.8456&zoom=16&size=800x800&maptype=roadmap&style=feature:all|element:labels.text.fill|color:0x9ca3af&style=feature:all|element:labels.text.stroke|color:0x111827&style=feature:administrative|element:geometry.fill|color:0x000000&style=feature:administrative|element:geometry.stroke|color:0x144b53&style=feature:landscape|element:geometry|color:0x1f2937&style=feature:poi|element:geometry|color:0x374151&style=feature:road|element:geometry|color:0x4b5563&style=feature:road.highway|element:geometry.fill|color:0x000000&style=feature:road.highway|element:geometry.stroke|color:0x0b0f19&style=feature:transit|element:geometry|color:0x1f2937&style=feature:water|element:geometry|color:0x0f172a')] bg-cover bg-center opacity-50 grayscale" />
          
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Radar effect */}
            {status !== "idle" && (
              <>
                <div className="absolute w-64 h-64 border-2 border-primary/20 rounded-full animate-ping" />
                <div className="absolute w-48 h-48 border border-primary/30 rounded-full animate-ping delay-150" />
                <div className="absolute w-32 h-32 border border-primary/40 rounded-full animate-ping delay-300" />
              </>
            )}
            
            {status === "success" ? (
              <div className="relative text-green-500 flex flex-col items-center">
                <MapPin size={48} className="fill-green-500/20 drop-shadow-[0_0_15px_rgba(34,197,94,0.5)]" />
                <div className="absolute -bottom-2 w-4 h-1 bg-black/30 blur-sm rounded-full" />
              </div>
            ) : status === "error" ? (
              <div className="relative text-red-500 flex flex-col items-center">
                <MapPin size={48} className="fill-red-500/20 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]" />
                <div className="absolute -bottom-2 w-4 h-1 bg-black/30 blur-sm rounded-full" />
              </div>
            ) : (
              <div className="relative text-primary flex flex-col items-center">
                <MapPin size={48} className="fill-primary/20 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                <div className="absolute -bottom-2 w-4 h-1 bg-black/30 blur-sm rounded-full" />
              </div>
            )}
          </div>

          {/* Area Kampus Radius Overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-80 h-80 rounded-full border-2 border-dashed border-green-500/30 bg-green-500/5" />
          </div>
        </div>

        {/* Status Panel */}
        <div className="glass rounded-3xl p-8 flex flex-col justify-center">
          {status === "idle" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center mb-6">
                <Navigation size={32} />
              </div>
              <h2 className="text-2xl font-bold mb-4">Verifikasi Kehadiran Anda</h2>
              <p className="text-foreground/60 mb-8">Pastikan Anda telah memberikan izin akses lokasi pada browser Anda.</p>
              <button 
                onClick={startGeofence}
                className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-semibold shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all active:scale-[0.98]"
              >
                Mulai Deteksi Lokasi
              </button>
            </motion.div>
          )}

          {(status === "locating" || status === "verifying") && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 text-primary flex items-center justify-center mb-6 relative">
                <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                <MapPin size={32} />
              </div>
              <h2 className="text-2xl font-bold mb-4">
                {status === "locating" ? "Mencari Sinyal GPS..." : "Memverifikasi Jarak..."}
              </h2>
              <p className="text-foreground/60 mb-8 animate-pulse">
                {status === "locating" ? "Mendapatkan koordinat latitude & longitude Anda." : "Memastikan Anda berada di dalam radius kampus (maks 100m)."}
              </p>
            </motion.div>
          )}

          {status === "success" && (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-green-500/10 text-green-500 flex items-center justify-center mb-6">
                <CheckCircle2 size={40} />
              </div>
              <h2 className="text-2xl font-bold mb-4">Anda Dalam Area Kampus!</h2>
              <div className="bg-foreground/5 rounded-2xl p-4 mb-8 text-sm space-y-2 text-left">
                <div className="flex justify-between border-b border-foreground/10 pb-2">
                  <span className="text-foreground/60">Latitude</span>
                  <span className="font-mono font-medium">-6.2088</span>
                </div>
                <div className="flex justify-between border-b border-foreground/10 pb-2">
                  <span className="text-foreground/60">Longitude</span>
                  <span className="font-mono font-medium">106.8456</span>
                </div>
                <div className="flex justify-between pb-1">
                  <span className="text-foreground/60">Akurasi</span>
                  <span className="font-mono font-medium text-green-500">± 12 meter</span>
                </div>
              </div>
              <button 
                onClick={() => { setStatus("idle"); alert("Absensi dikirim ke server!"); }}
                className="w-full py-4 bg-green-500 text-white rounded-2xl font-semibold shadow-lg hover:bg-green-600 transition-all active:scale-[0.98]"
              >
                Konfirmasi Kehadiran
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
