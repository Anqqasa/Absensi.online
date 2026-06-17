"use client";

import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, Users, Calendar, Settings, LogOut, QrCode, MapPin, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Sidebar({ role }: { role: "MAHASISWA" | "DOSEN" | "ADMIN" }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = {
    MAHASISWA: [
      { name: "Dashboard", icon: LayoutDashboard, href: "/mahasiswa" },
      { name: "Jadwal Kuliah", icon: Calendar, href: "/mahasiswa/jadwal" },
      { name: "Scan QR Absen", icon: QrCode, href: "/mahasiswa/scan" },
      { name: "Absen Lokasi", icon: MapPin, href: "/mahasiswa/lokasi" },
    ],
    DOSEN: [
      { name: "Dashboard", icon: LayoutDashboard, href: "/dosen" },
      { name: "Jadwal Mengajar", icon: Calendar, href: "/dosen/jadwal" },
      { name: "Sesi Absensi", icon: QrCode, href: "/dosen/sesi" },
      { name: "Daftar Mahasiswa", icon: Users, href: "/dosen/mahasiswa" },
    ],
    ADMIN: [
      { name: "Dashboard", icon: LayoutDashboard, href: "/admin" },
      { name: "Manajemen Data", icon: Users, href: "/admin/data" },
      { name: "Pengaturan", icon: Settings, href: "/admin/settings" },
    ],
  };

  const items = menuItems[role];

  return (
    <>
      {/* Mobile Toggle Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed top-6 left-6 z-40 p-2 glass rounded-xl text-foreground"
      >
        <Menu size={24} />
      </button>

      {/* Overlay for mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.div 
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 lg:w-64 h-full border-r border-foreground/10 bg-background/95 lg:bg-background/50 backdrop-blur-xl flex flex-col justify-between py-8 px-4 transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div>
          <div className="flex items-center justify-between px-4 mb-10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <h2 className="font-bold text-lg tracking-tight">Absensi Kampus</h2>
            </div>
            <button onClick={() => setIsOpen(false)} className="lg:hidden p-1 text-foreground/50 hover:text-foreground">
              <X size={20} />
            </button>
          </div>

          <nav className="space-y-2">
            {items.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;

              return (
                <Link 
                  key={item.name} 
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${
                    isActive 
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                      : "text-foreground/70 hover:bg-foreground/5 hover:text-foreground"
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium text-sm">{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="px-4">
          <Link 
            href="/login"
            className="flex items-center gap-3 px-4 py-3 rounded-2xl text-red-500 hover:bg-red-500/10 transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium text-sm">Keluar</span>
          </Link>
        </div>
      </motion.div>
    </>
  );
}
