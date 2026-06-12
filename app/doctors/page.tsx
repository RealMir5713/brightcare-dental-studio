import type { Metadata } from "next";
import { HeartHandshake, Microscope, ShieldCheck } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { DoctorCard } from "@/components/DoctorCard";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { doctors } from "@/lib/data";

export const metadata: Metadata = { title: "Our Doctors", description: "Meet the experienced and compassionate dentists at BrightCare Dental Studio." };

export default function DoctorsPage() {
  return (
    <>
      <PageHero eyebrow="Our Doctors" title="Clinical expertise, with a genuinely human touch" copy="Meet a team that believes your questions deserve time, your comfort deserves attention, and your care should always feel personal." />
      <section className="section-space">
        <div className="container-site">
          <SectionHeading eyebrow="Your care team" title="Dentists who listen first" copy="Our clinicians share one approach: understand the person, explain the options, and deliver precise care without pressure." align="center" />
          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">{doctors.map(doctor => <DoctorCard key={doctor.name} doctor={doctor} />)}</div>
        </div>
      </section>
      <section className="section-space bg-ocean-50/70">
        <div className="container-site grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <SectionHeading eyebrow="Our philosophy" title="The best care feels like a partnership" copy="We want you to understand your oral health and feel ownership of every decision. That means honest recommendations, calm appointments, and a team that remembers the details." />
            <div className="mt-9 space-y-6">
              {[
                [HeartHandshake, "Comfort before everything", "We check in often, explain each step, and offer gentle options for anxious patients."],
                [Microscope, "Precision that serves you", "Technology supports better diagnosis and planning, while your goals guide the treatment."],
                [ShieldCheck, "Continuity you can trust", "Our team works together so your experience feels connected from first visit to follow-up."]
              ].map(([Icon, title, copy]) => { const ItemIcon = Icon as typeof HeartHandshake; return <div key={title as string} className="flex gap-4"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-ocean-700 shadow-sm"><ItemIcon size={23} /></span><div><h3 className="font-bold text-ink">{title as string}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{copy as string}</p></div></div>; })}
            </div>
          </div>
          <div className="relative min-h-[490px] overflow-hidden rounded-4xl bg-gradient-to-br from-ocean-200 via-white to-mint-100 shadow-lift">
            <div className="absolute left-1/2 top-1/2 grid size-72 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[38px] border-white/70 text-center"><div><p className="text-5xl font-black tracking-[-0.05em] text-ink">30+</p><p className="mt-2 text-sm font-bold uppercase tracking-[0.16em] text-slate-500">Years of combined care</p></div></div>
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
