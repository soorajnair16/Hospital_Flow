"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { ProtectedLayout } from "@/components/ProtectedLayout";
import { Appointment } from "@/lib/appTypes";

export default function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAppointments() {
      try {
        const response = await api.get("/appointments/me");
        setAppointments(response.data);
      } catch {
        setAppointments([]);
      } finally {
        setLoading(false);
      }
    }
    loadAppointments();
  }, []);

  return (
    <ProtectedLayout>
      <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-panel">
            <h1 className="text-3xl font-semibold text-white">My appointments</h1>
            <p className="mt-2 text-sm text-slate-400">Review your upcoming tokens, rescheduling options, and booking status.</p>
          </div>
          {loading ? (
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-panel text-slate-300">Loading appointments…</div>
          ) : appointments.length === 0 ? (
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-panel text-slate-300">No appointments found.</div>
          ) : (
            <div className="grid gap-6">
              {appointments.map((appointment) => (
                <div key={appointment.id} className="rounded-3xl border border-white/10 bg-black/50 p-6 shadow-panel">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.3em] text-ice">Token ID</p>
                      <p className="mt-2 text-xl font-semibold text-white">{appointment.token}</p>
                    </div>
                    <span className="rounded-full bg-mint/10 px-4 py-2 text-sm font-semibold text-mint">{appointment.status}</span>
                  </div>
                  <div className="mt-5 grid gap-4 sm:grid-cols-3">
                    <div>
                      <p className="text-sm text-slate-400">Department</p>
                      <p className="mt-2 text-white">{appointment.department_id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Schedule</p>
                      <p className="mt-2 text-white">{new Date(appointment.scheduled_at).toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Instructions</p>
                      <p className="mt-2 text-white">{appointment.instructions || "None"}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </ProtectedLayout>
  );
}
