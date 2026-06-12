import type { Metadata } from "next";
import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import { Button } from "@/components/Button";
import { ClinicHours } from "@/components/ClinicHours";
import { Faq } from "@/components/Faq";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = { title: "Contact Us", description: "Contact BrightCare Dental Studio, find clinic hours, directions, and answers to common questions." };

export default function ContactPage() {
  const contacts = [
    { icon: Phone, label: "Call us", value: "(555) 014-8290", detail: "For appointments and urgent care", href: "tel:+15550148290" },
    { icon: Mail, label: "Email us", value: "hello@brightcaredental.com", detail: "We reply within one business day", href: "mailto:hello@brightcaredental.com" },
    { icon: MapPin, label: "Visit us", value: "245 Harbor Avenue, Suite 200", detail: "Riverton, CA 90210", href: "#location" }
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title="We’re here when you’re ready" copy="Have a question, need directions, or want to schedule care? Reach out and our friendly team will help." />
      <section className="section-space">
        <div className="container-site grid gap-6 md:grid-cols-3">
          {contacts.map(item => { const Icon = item.icon; return <a key={item.label} href={item.href} className="focus-ring group rounded-3xl border border-slate-100 bg-white p-7 shadow-card hover:-translate-y-1 hover:border-ocean-200"><span className="grid size-12 place-items-center rounded-2xl bg-ocean-50 text-ocean-700 group-hover:bg-ocean-600 group-hover:text-white"><Icon size={22} /></span><p className="mt-6 text-xs font-bold uppercase tracking-[0.15em] text-slate-400">{item.label}</p><h2 className="mt-2 break-words text-lg font-bold text-ink">{item.value}</h2><p className="mt-2 text-sm text-slate-500">{item.detail}</p></a>; })}
        </div>
      </section>
      <section id="location" className="section-space bg-slate-50/70">
        <div className="container-site grid gap-8 lg:grid-cols-[1fr_0.46fr]">
          <div className="relative min-h-[520px] overflow-hidden rounded-4xl bg-ocean-100 shadow-card">
            <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "42px 42px" }} />
            <div className="absolute left-[18%] top-[30%] h-3 w-[65%] rotate-12 rounded-full bg-white/90" />
            <div className="absolute left-[25%] top-[60%] h-3 w-[58%] -rotate-12 rounded-full bg-white/90" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center"><span className="mx-auto grid size-16 place-items-center rounded-full bg-ocean-600 text-white shadow-lift"><MapPin size={28} fill="currentColor" /></span><div className="mt-4 rounded-2xl bg-white px-6 py-4 shadow-lift"><p className="font-bold text-ink">BrightCare Dental Studio</p><p className="mt-1 text-xs text-slate-500">Easy parking · Elevator access</p></div></div>
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-ink p-5 text-white sm:left-auto sm:w-72"><p className="text-xs font-bold uppercase tracking-wider text-ocean-200">Getting here</p><p className="mt-2 text-sm leading-6 text-slate-300">Located on the second floor of Harbor Medical Plaza, next to Riverton Pharmacy.</p></div>
          </div>
          <ClinicHours />
        </div>
      </section>
      <section className="section-space">
        <div className="container-site grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <div><SectionHeading eyebrow="Before you visit" title="Common questions" copy="A few helpful details to make planning your appointment easier." /><Button href="/appointment" className="mt-8">Book Appointment</Button></div>
          <Faq />
        </div>
      </section>
      <section className="container-site pb-16 sm:pb-20 lg:pb-28">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-mint-50 p-7 sm:flex-row sm:items-center sm:p-10"><div className="flex gap-4"><Navigation className="shrink-0 text-mint-600" /><div><h2 className="text-xl font-bold text-ink">Need help finding us?</h2><p className="mt-2 text-sm leading-6 text-slate-600">Call the front desk and we’ll guide you from your current location.</p></div></div><Button href="tel:+15550148290" variant="secondary">Call for Directions</Button></div>
      </section>
    </>
  );
}
