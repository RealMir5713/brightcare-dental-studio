"use client";

import { CheckCircle2, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { services } from "@/lib/data";

export function AppointmentForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex min-h-96 flex-col items-center justify-center rounded-3xl bg-mint-50 p-8 text-center">
        <CheckCircle2 size={54} className="text-mint-600" />
        <h3 className="mt-5 text-2xl font-bold text-ink">Request received</h3>
        <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">Thank you. Our care coordinator will call you within one business day to confirm your appointment time.</p>
        <button onClick={() => setSent(false)} className="focus-ring mt-6 rounded-full bg-white px-5 py-3 text-sm font-bold text-ink shadow-sm">Send another request</button>
      </div>
    );
  }

  const field = "focus-ring min-h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-ink placeholder:text-slate-400 hover:border-ocean-300 focus:border-ocean-400 focus:bg-white";
  return (
    <form onSubmit={submit} className={compact ? "grid gap-4" : "grid gap-5 sm:grid-cols-2"}>
      <label className="text-sm font-bold text-ink">Full name<input className={`${field} mt-2`} name="name" type="text" placeholder="Your full name" required /></label>
      <label className="text-sm font-bold text-ink">Email address<input className={`${field} mt-2`} name="email" type="email" placeholder="you@example.com" required /></label>
      <label className="text-sm font-bold text-ink">Phone number<input className={`${field} mt-2`} name="phone" type="tel" placeholder="(555) 000-0000" required /></label>
      <label className="text-sm font-bold text-ink">Preferred date<input className={`${field} mt-2`} name="date" type="date" required /></label>
      <label className="text-sm font-bold text-ink">Service<select className={`${field} mt-2`} name="service" defaultValue="" required><option value="" disabled>Select a service</option>{services.map(service => <option key={service.slug}>{service.title}</option>)}</select></label>
      {!compact && <div className="hidden sm:block" />}
      <label className={`text-sm font-bold text-ink ${compact ? "" : "sm:col-span-2"}`}>How can we help?<textarea className={`${field} mt-2 min-h-32 resize-y py-3`} name="message" placeholder="Tell us about your dental needs or any scheduling preferences." required /></label>
      <div className={compact ? "" : "sm:col-span-2"}>
        <button type="submit" className="focus-ring flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-ocean-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-ocean-600/20 hover:-translate-y-0.5 hover:bg-ocean-700 sm:w-auto">
          Request Appointment <Send size={17} />
        </button>
        <p className="mt-3 text-xs leading-5 text-slate-500">This form is for appointment requests only. For urgent dental concerns, please call the clinic.</p>
      </div>
    </form>
  );
}
