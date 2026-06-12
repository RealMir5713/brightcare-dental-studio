import type { Metadata } from "next";
import { CheckCircle2, LockKeyhole, Phone } from "lucide-react";
import { AppointmentForm } from "@/components/AppointmentForm";
import { ClinicHours } from "@/components/ClinicHours";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Book an Appointment", description: "Request a dental appointment with BrightCare Dental Studio." };

export default function AppointmentPage() {
  return (
    <>
      <PageHero eyebrow="Appointment" title="Let’s find a time that works for you" copy="Send a request in just a few minutes. Our care coordinator will call to confirm your visit and answer any questions." />
      <section className="section-space bg-slate-50/70">
        <div className="container-site grid gap-8 lg:grid-cols-[1fr_0.42fr] lg:items-start">
          <div className="rounded-4xl bg-white p-6 shadow-card sm:p-10 lg:p-12">
            <div className="mb-9 flex flex-col gap-4 border-b border-slate-100 pb-7 sm:flex-row sm:items-center sm:justify-between">
              <div><p className="text-xs font-bold uppercase tracking-[0.15em] text-ocean-600">Appointment request</p><h2 className="mt-2 text-2xl font-bold text-ink">Tell us how we can help</h2></div>
              <span className="flex items-center gap-2 text-xs font-semibold text-slate-500"><LockKeyhole size={15} className="text-mint-600" /> Your information is private</span>
            </div>
            <AppointmentForm />
          </div>
          <aside className="space-y-6">
            <ClinicHours dark />
            <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-card">
              <Phone className="text-ocean-600" />
              <h3 className="mt-4 text-xl font-bold text-ink">Prefer to call?</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">Our front desk can help with scheduling, insurance questions, and urgent visits.</p>
              <a href="tel:+15550148290" className="focus-ring mt-6 inline-flex rounded-full bg-ocean-50 px-5 py-3 text-sm font-bold text-ocean-700">(555) 014-8290</a>
            </div>
          </aside>
        </div>
      </section>
      <section className="section-space">
        <div className="container-site grid gap-8 md:grid-cols-3">
          {[["1", "Send your request", "Choose your preferred date and tell us what brings you in."], ["2", "We’ll call to confirm", "A care coordinator will reach out within one business day."], ["3", "Arrive with confidence", "We will share everything you need to know before your visit."]].map(([n,title,copy]) => <div key={n} className="flex gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-mint-100 font-black text-mint-600">{n}</span><div><h3 className="font-bold text-ink">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p></div></div>)}
        </div>
        <div className="container-site mt-10"><p className="flex items-center justify-center gap-2 text-center text-sm font-semibold text-slate-500"><CheckCircle2 size={17} className="text-mint-600" /> No commitment required. Treatment and costs are always reviewed before care begins.</p></div>
      </section>
    </>
  );
}
