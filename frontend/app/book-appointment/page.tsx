"use client";

import { BookingForm } from "@/components/BookingForm";
import { ProtectedLayout } from "@/components/ProtectedLayout";

export default function BookAppointmentPage() {
  return (
    <ProtectedLayout>
      <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <BookingForm />
        </div>
      </main>
    </ProtectedLayout>
  );
}
