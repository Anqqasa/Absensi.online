"use client";

import { motion } from "framer-motion";
import { Users, GraduationCap, Building2, Server, MoreHorizontal } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Sistem Administrasi</h1>
          <p className="text-foreground/60">Ringkasan data master dan status server hari ini.</p>
        </div>
        <button className="px-5 py-2.5 bg-foreground text-background rounded-xl font-medium shadow-md hover:bg-foreground/90 transition-all">
          Tambah Data Master
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Total Mahasiswa", count: "14.205", icon: GraduationCap, color: "text-blue-500", bg: "bg-blue-500/10" },
          { title: "Total Dosen", count: "482", icon: Users, color: "text-purple-500", bg: "bg-purple-500/10" },
          { title: "Mata Kuliah", count: "312", icon: Building2, color: "text-orange-500", bg: "bg-orange-500/10" },
          { title: "Status Server", count: "Online", icon: Server, color: "text-green-500", bg: "bg-green-500/10" },
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="glass p-6 rounded-3xl flex flex-col justify-center">
              <div className={`w-12 h-12 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4`}>
                <Icon size={24} />
              </div>
              <h3 className="text-3xl font-bold mb-1">{stat.count}</h3>
              <p className="text-foreground/60 text-sm">{stat.title}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass rounded-3xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Aktivitas Terbaru</h2>
            <button className="text-sm font-medium text-primary hover:underline">Lihat Semua</button>
          </div>
          <div className="space-y-4">
            {[
              { log: "Penambahan Mata Kuliah 'Jaringan Saraf Tiruan'", user: "Admin Utama", time: "10 menit yang lalu" },
              { log: "Update jadwal semester Ganjil 2026/2027", user: "Admin Fakultas", time: "1 jam yang lalu" },
              { log: "Sinkronisasi data absensi server lokal", user: "Sistem Otomatis", time: "3 jam yang lalu" },
              { log: "Pendaftaran 120 mahasiswa baru", user: "Admin Akademik", time: "5 jam yang lalu" },
            ].map((activity, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-2xl hover:bg-foreground/5 transition-colors">
                <div>
                  <p className="font-semibold">{activity.log}</p>
                  <p className="text-sm text-foreground/50">Oleh: {activity.user}</p>
                </div>
                <span className="text-xs text-foreground/40 font-medium">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-3xl p-6 border border-primary/20 bg-gradient-to-br from-background to-primary/5">
          <h2 className="text-xl font-bold mb-6">Pintasan Manajemen</h2>
          <div className="flex flex-col gap-3">
            <button className="w-full text-left px-5 py-4 rounded-2xl bg-foreground/5 hover:bg-primary hover:text-primary-foreground transition-all font-medium flex justify-between items-center group">
              Kelola Pengguna
              <MoreHorizontal size={18} className="opacity-50 group-hover:opacity-100" />
            </button>
            <button className="w-full text-left px-5 py-4 rounded-2xl bg-foreground/5 hover:bg-primary hover:text-primary-foreground transition-all font-medium flex justify-between items-center group">
              Penjadwalan Kelas
              <MoreHorizontal size={18} className="opacity-50 group-hover:opacity-100" />
            </button>
            <button className="w-full text-left px-5 py-4 rounded-2xl bg-foreground/5 hover:bg-primary hover:text-primary-foreground transition-all font-medium flex justify-between items-center group">
              Laporan Kehadiran Global
              <MoreHorizontal size={18} className="opacity-50 group-hover:opacity-100" />
            </button>
            <button className="w-full text-left px-5 py-4 rounded-2xl bg-foreground/5 hover:bg-primary hover:text-primary-foreground transition-all font-medium flex justify-between items-center group">
              Konfigurasi Sistem
              <MoreHorizontal size={18} className="opacity-50 group-hover:opacity-100" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
