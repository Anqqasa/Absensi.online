"use client";

import { motion } from "framer-motion";
import { Users, GraduationCap, Building2, Plus, Search, MoreVertical } from "lucide-react";
import { useState } from "react";

export default function AdminDataPage() {
  const [activeTab, setActiveTab] = useState("Mahasiswa");

  const tabs = ["Mahasiswa", "Dosen", "Mata Kuliah"];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Manajemen Data</h1>
        <p className="text-foreground/60">Kelola data master pengguna dan akademik.</p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        {/* Tabs */}
        <div className="flex bg-foreground/5 p-1 rounded-2xl w-full md:w-auto overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 md:flex-none px-6 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-background text-foreground shadow-sm"
                  : "text-foreground/60 hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex w-full md:w-auto gap-3">
          <div className="relative flex-1 md:w-64">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" />
            <input 
              type="text" 
              placeholder={`Cari ${activeTab}...`} 
              className="w-full pl-10 pr-4 py-2.5 bg-foreground/5 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/50 outline-none"
            />
          </div>
          <button className="px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-md shadow-primary/20 shrink-0">
            <Plus size={18} /> <span className="hidden sm:inline">Tambah Data</span>
          </button>
        </div>
      </div>

      {/* Data Table Placeholder */}
      <div className="glass rounded-3xl overflow-hidden border border-foreground/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-foreground/10 bg-foreground/5">
                <th className="py-4 px-6 font-medium text-sm text-foreground/70">ID / Nomor Induk</th>
                <th className="py-4 px-6 font-medium text-sm text-foreground/70">Nama Lengkap</th>
                <th className="py-4 px-6 font-medium text-sm text-foreground/70">Email</th>
                <th className="py-4 px-6 font-medium text-sm text-foreground/70">Status</th>
                <th className="py-4 px-6 font-medium text-sm text-foreground/70 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map((_, idx) => (
                <tr key={idx} className="border-b border-foreground/10 last:border-0 hover:bg-foreground/[0.02] transition-colors">
                  <td className="py-4 px-6 font-mono text-sm">F5212301{idx}</td>
                  <td className="py-4 px-6 font-semibold">Pengguna Mock {idx}</td>
                  <td className="py-4 px-6 text-foreground/70">user{idx}@kampus.ac.id</td>
                  <td className="py-4 px-6">
                    <span className="px-3 py-1 bg-green-500/10 text-green-500 rounded-full text-xs font-semibold">Aktif</span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="p-2 text-foreground/50 hover:text-foreground hover:bg-foreground/10 rounded-lg transition-colors inline-block">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-foreground/10 flex justify-between items-center text-sm text-foreground/50">
          <span>Menampilkan 1-5 dari 124 data</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 hover:bg-foreground/10 rounded-lg transition-colors">Sebelumnya</button>
            <button className="px-3 py-1 hover:bg-foreground/10 rounded-lg transition-colors">Selanjutnya</button>
          </div>
        </div>
      </div>
    </div>
  );
}
