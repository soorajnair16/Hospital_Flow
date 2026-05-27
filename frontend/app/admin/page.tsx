"use client";

import { Sidebar } from "@/components/Sidebar";
import { ProtectedLayout } from "@/components/ProtectedLayout";
import Link from "next/link";

export default function AdminHomePage() {
  return (
    <ProtectedLayout>
      <div className="min-h-screen bg-canvas">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 lg:grid-cols-[280px_1fr] lg:px-6">
          <Sidebar />
          <section className="space-y-6">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-panel">
              <p className="text-sm uppercase tracking-[0.3em] text-ice">Admin center</p>
              <h1 className="mt-3 text-3xl font-semibold text-white">Hospital operations command</h1>
              <p className="mt-4 text-sm text-slate-400">Access live queue flow, operational analytics and crowd monitoring from a unified interface.</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {[
                { title: "Queue control", href: "/admin/queues" },
                { title: "Analytics studio", href: "/admin/analytics" },
                { title: "Crowd monitor", href: "/admin/crowd-monitor" },
              ].map((item) => (
                <Link key={item.href} href={item.href} className="rounded-3xl border border-white/10 bg-black/50 p-6 text-white transition hover:border-mint/30 hover:bg-white/5">
                  <p className="text-sm uppercase tracking-[0.3em] text-ice">{item.title}</p>
                  <p className="mt-4 text-xl font-semibold">Open module</p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </ProtectedLayout>
  );
}
