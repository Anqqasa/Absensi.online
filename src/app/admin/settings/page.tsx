"use client";

import { motion } from "framer-motion";
import { Save, Bell, Shield, Smartphone, Globe } from "lucide-react";

export default function AdminSettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Pengaturan Sistem</h1>
        <p className="text-foreground/60">Konfigurasi preferensi aplikasi dan parameter absensi.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-2">
          {[
            { id: "general", label: "Umum", icon: Globe, active: true },
            { id: "security", label: "Keamanan", icon: Shield, active: false },
            { id: "notifications", label: "Notifikasi", icon: Bell, active: false },
            { id: "devices", label: "Perangkat", icon: Smartphone, active: false },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all text-left ${
                  item.active
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 font-medium"
                    : "text-foreground/70 hover:bg-foreground/5 hover:text-foreground"
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="glass rounded-3xl p-8 space-y-6 border border-foreground/5">
            <h2 className="text-xl font-bold border-b border-foreground/10 pb-4">Parameter Absensi</h2>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Radius Toleransi Geofencing (meter)</label>
                <input 
                  type="number" 
                  defaultValue={100}
                  className="w-full px-4 py-3 bg-foreground/5 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/50 outline-none"
                />
                <p className="text-xs text-foreground/50">Jarak maksimal mahasiswa dari dosen untuk dapat melakukan absensi lokasi.</p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Durasi Refresh QR Code (detik)</label>
                <input 
                  type="number" 
                  defaultValue={10}
                  className="w-full px-4 py-3 bg-foreground/5 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/50 outline-none"
                />
                <p className="text-xs text-foreground/50">Waktu jeda rotasi kode QR di layar dosen untuk mencegah kecurangan.</p>
              </div>
            </div>
          </div>

          <div className="glass rounded-3xl p-8 space-y-6 border border-foreground/5">
            <h2 className="text-xl font-bold border-b border-foreground/10 pb-4">Sistem</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl border border-foreground/10">
                <div>
                  <h3 className="font-semibold">Mode Pemeliharaan</h3>
                  <p className="text-sm text-foreground/60 mt-1">Nonaktifkan akses sistem sementara.</p>
                </div>
                <div className="w-12 h-6 bg-foreground/20 rounded-full relative cursor-pointer">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-all flex items-center gap-2 shadow-md shadow-primary/20">
              <Save size={18} /> Simpan Pengaturan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
