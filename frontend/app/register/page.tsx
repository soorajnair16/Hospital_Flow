"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { register } from "@/lib/auth";
import { toast, Toaster } from "react-hot-toast";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    try {
      await register({ email, full_name: fullName, password, role });
      toast.success("Account created successfully");
      router.push("/dashboard");
    } catch (error) {
      toast.error("Unable to create account.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-canvas px-4 py-10 sm:px-6 lg:px-8">
      <Toaster />
      <div className="mx-auto max-w-md space-y-8 rounded-[32px] border border-white/10 bg-white/5 p-10 shadow-panel">
        <div className="space-y-2 text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-ice">Register</p>
          <h1 className="text-3xl font-semibold text-white">Join the smart hospital network</h1>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <label className="block text-sm text-slate-300">
            Full name
            <input type="text" value={fullName} required onChange={(event) => setFullName(event.target.value)} className="mt-2 w-full rounded-3xl border border-white/10 bg-black/60 p-4 text-white outline-none focus:border-mint focus:ring-2 focus:ring-mint/20" />
          </label>
          <label className="block text-sm text-slate-300">
            Email address
            <input type="email" value={email} required onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-3xl border border-white/10 bg-black/60 p-4 text-white outline-none focus:border-mint focus:ring-2 focus:ring-mint/20" />
          </label>
          <label className="block text-sm text-slate-300">
            Password
            <input type="password" value={password} required onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded-3xl border border-white/10 bg-black/60 p-4 text-white outline-none focus:border-mint focus:ring-2 focus:ring-mint/20" />
          </label>
          <label className="block text-sm text-slate-300">
            Role
            <select value={role} onChange={(event) => setRole(event.target.value)} className="mt-2 w-full rounded-3xl border border-white/10 bg-black/60 p-4 text-white outline-none focus:border-mint focus:ring-2 focus:ring-mint/20">
              <option value="patient">Patient</option>
              <option value="receptionist">Receptionist</option>
              <option value="admin">Admin</option>
            </select>
          </label>
          <button type="submit" disabled={loading} className="w-full rounded-full bg-mint px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60">
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>
        <p className="text-center text-sm text-slate-400">
          Already have an account? <Link href="/login" className="text-mint">Sign in</Link>
        </p>
      </div>
    </main>
  );
}
