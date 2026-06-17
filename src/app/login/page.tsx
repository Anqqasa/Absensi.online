"use client";

import { motion } from "framer-motion";
import { Lock, User as UserIcon, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { signIn } from "next-auth/react";

export default function LoginPage() {
  const [role, setRole] = useState<"MAHASISWA" | "DOSEN" | "ADMIN">("MAHASISWA");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Using mock identifier based on role if left blank for testing, but we have required on inputs.
    // We pass the role in the identifier just so the mock NextAuth backend knows what role to assign!
    const mockIdentifier = identifier + " " + role;

    const result = await signIn("credentials", {
      redirect: false,
      identifier: mockIdentifier,
      password: password,
    });

    setIsLoading(false);

    if (result?.error) {
      alert("Login gagal: " + result.error);
    } else {
      if (role === "MAHASISWA") router.push("/mahasiswa");
      else if (role === "DOSEN") router.push("/dosen");
      else router.push("/admin");
    }
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center min-h-screen p-6 relative overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-blue-500/20 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] bg-purple-500/20 rounded-full blur-[120px]" />
      </div>

      <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-foreground/60 hover:text-foreground transition-colors z-20">
        <ArrowLeft size={20} />
        <span>Kembali</span>
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md z-10"
      >
        <div className="glass p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
          
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Selamat Datang</h1>
            <p className="text-foreground/60 text-sm">Masuk ke sistem absensi kampus Anda</p>
          </div>

          <div className="flex bg-foreground/5 p-1 rounded-2xl mb-8">
            {(["MAHASISWA", "DOSEN", "ADMIN"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`flex-1 py-2 text-sm font-medium rounded-xl transition-all ${
                  role === r ? "bg-background shadow-md text-foreground" : "text-foreground/60 hover:text-foreground"
                }`}
              >
                {r.charAt(0) + r.slice(1).toLowerCase()}
              </button>
            ))}
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground/80">
                {role === "MAHASISWA" ? "NIM / Email" : role === "DOSEN" ? "NIDN / Email" : "Username / Email"}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-foreground/40">
                  <UserIcon size={18} />
                </div>
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-foreground/5 border border-foreground/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-foreground"
                  placeholder={`Masukkan ${role === "MAHASISWA" ? "NIM" : role === "DOSEN" ? "NIDN" : "Username"}`}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-foreground/80">Kata Sandi</label>
                <a href="#" className="text-xs text-primary hover:underline">Lupa sandi?</a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-foreground/40">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-foreground/5 border border-foreground/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-foreground"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-4 mt-6 bg-primary text-primary-foreground rounded-2xl font-semibold transition-all active:scale-[0.98] shadow-lg shadow-primary/25 flex justify-center items-center gap-2 ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-primary/90'}`}
            >
              {isLoading ? (
                <>
                  <span className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                  Memproses...
                </>
              ) : (
                "Masuk Sekarang"
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-foreground/50 mt-8">
          Belum punya akun? <a href="#" className="text-primary hover:underline">Hubungi Admin Fakultas</a>
        </p>
      </motion.div>
    </main>
  );
}
