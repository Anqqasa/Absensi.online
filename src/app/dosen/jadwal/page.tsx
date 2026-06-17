"use client";

import { motion } from "framer-motion";
import { Calendar as CalendarIcon, Clock, MapPin, Search, Users } from "lucide-react";

export default function JadwalMengajar() {
  const schedule = [
    { day: "Senin", items: [
      { time: "08:00 - 10:30", course: "Kecerdasan Buatan (AI)", room: "Lab Komputer 1", type: "Praktek", students: 40 },
      { time: "13:00 - 15:30", course: "Pemrograman Web", room: "Ruang F.201", type: "Teori", students: 45 }
    ]},
    { day: "Selasa", items: [
      { time: "10:00 - 12:30", course: "Machine Learning Lanjut", room: "Lab Komputer 2", type: "Praktek", students: 35 }
    ]},
    { day: "Kamis", items: [
      { time: "08:00 - 10:30", course: "Struktur Data", room: "Ruang F.105", type: "Teori", students: 60 }
    ]}
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Jadwal Mengajar</h1>
          <p className="text-foreground/60">Semester Ganjil 2026/2027</p>
        </div>
        <div className="relative w-full md:w-auto">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" />
          <input 
            type="text" 
            placeholder="Cari jadwal..." 
            className="w-full pl-10 pr-4 py-2 bg-foreground/5 border border-foreground/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {schedule.map((dayData, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={idx} 
            className="glass rounded-3xl p-6 h-full"
          >
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-foreground/10">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <CalendarIcon size={20} />
              </div>
              <h2 className="text-xl font-bold">{dayData.day}</h2>
            </div>

            <div className="space-y-6">
              {dayData.items.map((item, i) => (
                <div key={i} className="relative pl-6 before:absolute before:left-1 before:top-2 before:w-2 before:h-2 before:bg-primary before:rounded-full after:absolute after:left-[7px] after:top-4 after:w-0.5 after:h-full after:bg-primary/20 last:after:hidden">
                  <h3 className="font-bold text-lg mb-1">{item.course}</h3>
                  <div className="space-y-2 text-sm text-foreground/70">
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-primary" /> {item.time}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-primary" /> {item.room}
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={14} className="text-primary" /> {item.students} Mahasiswa
                    </div>
                  </div>
                  <span className="inline-block mt-3 px-2.5 py-1 bg-foreground/5 rounded-lg text-xs font-medium">
                    {item.type}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
