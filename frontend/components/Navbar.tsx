import Link from "next/link";
import { Bell, Home, Layers, LogIn, UserCircle2 } from "lucide-react";

interface NavbarProps {
  role?: string;
}

export function Navbar({ role }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.3em] text-ice">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-mint/10 text-mint">SH</div>
          Smart Hospital
        </Link>
        <nav className="hidden items-center gap-4 md:flex">
          <Link href="/dashboard" className="text-sm text-slate-300 hover:text-white">Dashboard</Link>
          <Link href="/book-appointment" className="text-sm text-slate-300 hover:text-white">Book</Link>
          <Link href="/live-status" className="text-sm text-slate-300 hover:text-white">Live Status</Link>
          {role === "admin" ? <Link href="/admin" className="text-sm text-slate-300 hover:text-white">Admin</Link> : null}
        </nav>
        <div className="flex items-center gap-3">
          <button className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10 md:inline-flex">
            <Bell size={16} /> Alerts
          </button>
          <Link href="/login" className="rounded-full bg-mint px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
            Sign In <LogIn size={16} />
          </Link>
        </div>
      </div>
    </header>
  );
}
