import Link from "next/link";
import { CalendarCheck, ChartBar, Clock3, Eye, LayoutDashboard, MapPin } from "lucide-react";

export function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-80 shrink-0 border-r border-white/10 bg-black/40 px-5 py-8 backdrop-blur-xl lg:block">
      <div className="space-y-8">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Operations Center</p>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm text-slate-300">Role</p>
            <p className="mt-2 text-lg font-semibold text-white">Reception & Flow</p>
          </div>
        </div>
        <nav className="space-y-1 text-sm text-slate-300">
          {[
            { href: "/admin", label: "Overview", icon: LayoutDashboard },
            { href: "/admin/queues", label: "Live Queues", icon: Clock3 },
            { href: "/admin/analytics", label: "Analytics", icon: ChartBar },
            { href: "/admin/crowd-monitor", label: "Crowd Monitor", icon: Eye },
            { href: "/book-appointment", label: "Book Appointment", icon: CalendarCheck },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-3xl px-4 py-3 transition hover:bg-white/5 hover:text-white">
              <item.icon size={18} />
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
}
