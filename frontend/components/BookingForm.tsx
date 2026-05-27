"use client";

import { useState } from "react";
import api from "@/lib/api";
import { toast } from "react-hot-toast";

export function BookingForm() {
  const [department, setDepartment] = useState("General Medicine");
  const [scheduledAt, setScheduledAt] = useState("");
  const [instructions, setInstructions] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    try {
      await api.post("/appointments", {
        department_name: department,
        scheduled_at: scheduledAt,
        instructions,
      });
      toast.success("Appointment created successfully.");
    } catch (error) {
      toast.error("Unable to submit appointment. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-panel">
      <div>
        <h2 className="text-xl font-semibold text-white">Request a smart booking token</h2>
        <p className="mt-2 text-sm text-slate-400">Schedule your appointment with real-time token tracking, QR-enabled check-in and wait-time guidance.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-300">
          Department
          <select value={department} onChange={(event) => setDepartment(event.target.value)} className="w-full rounded-3xl border border-white/10 bg-black/50 p-4 text-white outline-none focus:border-mint focus:ring-2 focus:ring-mint/20">
            <option value="General Medicine">General Medicine</option>
            <option value="Cardiology">Cardiology</option>
            <option value="Radiology">Radiology</option>
            <option value="Emergency">Emergency</option>
            <option value="Pediatrics">Pediatrics</option>
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          Appointment time
          <input type="datetime-local" value={scheduledAt} onChange={(event) => setScheduledAt(event.target.value)} className="w-full rounded-3xl border border-white/10 bg-black/50 p-4 text-white outline-none focus:border-mint focus:ring-2 focus:ring-mint/20" required />
        </label>
      </div>

      <label className="space-y-2 text-sm text-slate-300">
        Notes / instructions
        <textarea value={instructions} onChange={(event) => setInstructions(event.target.value)} rows={4} className="w-full rounded-3xl border border-white/10 bg-black/50 p-4 text-white outline-none focus:border-mint focus:ring-2 focus:ring-mint/20" />
      </label>

      <button type="submit" disabled={loading} className="inline-flex items-center justify-center rounded-full bg-mint px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60">
        {loading ? "Creating..." : "Create appointment"}
      </button>
    </form>
  );
}
