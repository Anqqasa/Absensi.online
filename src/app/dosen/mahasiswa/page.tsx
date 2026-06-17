"use client";

import { Search, Filter, MoreHorizontal, CheckCircle2, XCircle } from "lucide-react";

export default function DaftarMahasiswa() {
  const students = [
    { id: "F52123019", name: "Andi Saputra", course: "Kecerdasan Buatan (AI)", attendance: 95, status: "Aman" },
    { id: "F52123020", name: "Budi Santoso", course: "Kecerdasan Buatan (AI)", attendance: 80, status: "Aman" },
    { id: "F52123021", name: "Citra Kirana", course: "Kecerdasan Buatan (AI)", attendance: 65, status: "Peringatan" },
    { id: "F52123022", name: "Dewi Lestari", course: "Kecerdasan Buatan (AI)", attendance: 90, status: "Aman" },
    { id: "F52123023", name: "Eko Prasetyo", course: "Pemrograman Web", attendance: 45, status: "Kritis" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Daftar Mahasiswa</h1>
          <p className="text-foreground/60">Pantau persentase kehadiran seluruh mahasiswa per mata kuliah.</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" />
            <input 
              type="text" 
              placeholder="Cari nama atau NIM..." 
              className="w-full pl-10 pr-4 py-2 bg-foreground/5 border border-foreground/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
            />
          </div>
          <button className="p-2 border border-foreground/10 bg-foreground/5 rounded-xl hover:bg-foreground/10 transition-colors">
            <Filter size={20} className="text-foreground/70" />
          </button>
        </div>
      </div>

      <div className="glass rounded-3xl overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="border-b border-foreground/10 bg-foreground/5">
              <th className="py-4 px-6 font-medium text-sm text-foreground/70">NIM</th>
              <th className="py-4 px-6 font-medium text-sm text-foreground/70">Nama Mahasiswa</th>
              <th className="py-4 px-6 font-medium text-sm text-foreground/70">Mata Kuliah</th>
              <th className="py-4 px-6 font-medium text-sm text-foreground/70">Kehadiran</th>
              <th className="py-4 px-6 font-medium text-sm text-foreground/70">Status</th>
              <th className="py-4 px-6 font-medium text-sm text-foreground/70">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, idx) => (
              <tr key={idx} className="border-b border-foreground/10 last:border-0 hover:bg-foreground/[0.02] transition-colors">
                <td className="py-4 px-6 font-mono font-medium">{student.id}</td>
                <td className="py-4 px-6 font-semibold">{student.name}</td>
                <td className="py-4 px-6 text-foreground/80">{student.course}</td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    <span className="font-bold">{student.attendance}%</span>
                    {student.attendance >= 75 ? (
                      <CheckCircle2 size={16} className="text-green-500" />
                    ) : (
                      <XCircle size={16} className="text-red-500" />
                    )}
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                    student.status === "Aman" ? "bg-green-500/10 text-green-500" :
                    student.status === "Peringatan" ? "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400" :
                    "bg-red-500/10 text-red-500"
                  }`}>
                    {student.status}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <button className="p-2 text-foreground/50 hover:text-foreground hover:bg-foreground/10 rounded-lg transition-colors">
                    <MoreHorizontal size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
