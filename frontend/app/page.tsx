'use client';

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Clock3 } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen px-6 py-12 sm:px-10">
      <div className="mx-auto max-w-6xl space-y-16">
        <section className="rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl shadow-panel">
          <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-ice">Smart Hospital Flow</p>
              <h1 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
                AI-powered operational intelligence for hospital bookings and queues.
              </h1>
              <p className="mt-4 max-w-2xl text-sm text-slate-300 sm:text-base">
                Deliver premium patient flow, real-time wait estimates, crowd forecasting and admin analytics in a single intelligent operations center.
              </p>
            </div>
            <Link href="/login" className="inline-flex items-center justify-center gap-2 rounded-full bg-mint px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
              Explore the platform <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { title: "Queue Optimization", description: "Live token tracking, smart priority flow and predicted wait times.", icon: Clock3 },
              { title: "Booking Intelligence", description: "Fast appointment creation, rescheduling and QR-enabled check-in.", icon: ShieldCheck },
              { title: "Operational Analytics", description: "Occupancy visuals, crowd alerts and department load insights.", icon: ArrowRight },
            ].map((feature) => (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="rounded-3xl border border-white/10 bg-canvas/90 p-6"
              >
                <feature.icon className="mb-4 h-8 w-8 text-mint" />
                <h2 className="text-xl font-semibold text-white">{feature.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-300">{feature.description}</p>
              </motion.article>
            ))}
          </div>
        </section>
        <section className="grid gap-6 lg:grid-cols-2">
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-panel"
            >
              <h2 className="text-xl font-semibold text-white">Designed for every hospital role</h2>
              <p className="mt-4 text-sm text-slate-300">
                Patients book appointments, receptionists manage tokens and admins monitor the entire hospital ecosystem through intuitive analytics.
              </p>
            </motion.div>
          </AnimatePresence>
          <div className="space-y-4 rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-panel">
            <div className="flex items-center justify-between text-sm text-slate-400">
              <span>Live occupancy</span>
              <strong className="text-mint">72%</strong>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-2 w-3/4 rounded-full bg-mint" />
            </div>
            <div className="flex items-center justify-between text-sm text-slate-400">
              <span>Today&apos;s tokens</span>
              <strong className="text-ice">128</strong>
            </div>
            <div className="rounded-3xl border border-white/10 bg-canvas/90 p-5 text-sm text-slate-300">
              <p className="font-medium text-white">Enterprise-grade hospital operations, built for pilot deployments and investor demos.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

