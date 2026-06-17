"use client";

import { motion } from "framer-motion";
import { QrCode, Play, StopCircle, FileText, Download } from "lucide-react";

export default function SesiAbsensi() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Manajemen Sesi Absensi</h1>
          <p className="text-foreground/60">Kelola sesi absensi aktif dan lihat riwayat sesi sebelumnya.</p>
        </div>
        <button className="px-5 py-2.5 bg-primary text-primary-foreground rounded-xl font-medium shadow-md hover:bg-primary/90 transition-all flex items-center gap-2">
          <Play size={18} /> Buka Sesi Baru
        </button>
      </div>

      <div className="glass rounded-3xl p-6">
        <h2 className="text-xl font-bold mb-6">Riwayat Sesi Terakhir</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-foreground/10 bg-foreground/5">
                <th className="py-4 px-6 font-medium text-sm text-foreground/70">Tanggal & Waktu</th>
                <th className="py-4 px-6 font-medium text-sm text-foreground/70">Mata Kuliah</th>
                <th className="py-4 px-6 font-medium text-sm text-foreground/70">Kehadiran</th>
                <th className="py-4 px-6 font-medium text-sm text-foreground/70">Status</th>
                <th className="py-4 px-6 font-medium text-sm text-foreground/70">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {[
                { date: "15 Jun 2026", time: "08:00 - 10:30", course: "Kecerdasan Buatan (AI)", present: 38, total: 40, status: "Selesai" },
                { date: "10 Jun 2026", time: "13:00 - 15:30", course: "Pemrograman Web", present: 42, total: 45, status: "Selesai" },
                { date: "08 Jun 2026", time: "08:00 - 10:30", course: "Kecerdasan Buatan (AI)", present: 40, total: 40, status: "Selesai" },
                { date: "03 Jun 2026", time: "13:00 - 15:30", course: "Pemrograman Web", present: 43, total: 45, status: "Selesai" },
              ].map((session, idx) => (
                <tr key={idx} className="border-b border-foreground/10 last:border-0 hover:bg-foreground/[0.02] transition-colors">
                  <td className="py-4 px-6">
                    <p className="font-semibold">{session.date}</p>
                    <p className="text-sm text-foreground/50">{session.time}</p>
                  </td>
                  <td className="py-4 px-6 font-medium">{session.course}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-foreground/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-green-500 rounded-full" 
                          style={{ width: `${(session.present / session.total) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{session.present}/{session.total}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-block px-3 py-1 bg-foreground/10 text-foreground/70 rounded-full text-xs font-semibold">
                      {session.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors" title="Lihat Detail">
                        <FileText size={18} />
                      </button>
                      <button className="p-2 text-foreground/60 hover:bg-foreground/10 hover:text-foreground rounded-lg transition-colors" title="Unduh Rekap (Excel)">
                        <Download size={18} />
                      </button>
                    </div>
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
