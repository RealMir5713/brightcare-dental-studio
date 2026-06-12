import type { Metadata } from "next";
import { Check, ChevronRight, Phone } from "lucide-react";
import { Button } from "@/components/Button";
import { CtaBanner } from "@/components/CtaBanner";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/lib/data";

export const metadata: Metadata = { title: "Dental Services", description: "Preventive, cosmetic, orthodontic, restorative, and emergency dental care at BrightCare Dental Studio." };

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title="Modern dental care for every stage of your smile" copy="From prevention to complete restoration, our team combines clinical skill with a calm, personal experience." />
      <section className="section-space">
        <div className="container-site">
          <SectionHeading eyebrow="Our treatments" title="Clear options. Thoughtful care." copy="Every recommendation starts with a conversation. We explain what we see, what can wait, and which treatment best fits your health and goals." />
          <div className="mt-14 space-y-7">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article id={service.slug} key={service.slug} className="scroll-mt-28 overflow-hidden rounded-4xl border border-slate-100 bg-white shadow-card">
                  <div className="grid lg:grid-cols-[0.42fr_0.58fr]">
                    <div className={`relative min-h-72 overflow-hidden p-8 ${index % 2 ? "bg-mint-50" : "bg-ocean-50"}`}>
                      <div className="absolute -right-16 -top-20 size-64 rounded-full border-[45px] border-white/60" />
                      <div className={`relative grid size-16 place-items-center rounded-2xl ${service.accent}`}><Icon size={31} /></div>
                      <p className="relative mt-20 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">{service.short}</p>
                      <p className="relative mt-2 text-sm font-semibold text-ink">Typical visit: {service.duration}</p>
                    </div>
                    <div className="p-8 sm:p-10 lg:p-12">
                      <h2 className="text-3xl font-bold tracking-[-0.03em] text-ink">{service.title}</h2>
                      <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">{service.description}</p>
                      <div className="mt-7 grid gap-3 sm:grid-cols-3">{service.includes.map(item => <p key={item} className="flex items-start gap-2 text-sm font-semibold text-slate-700"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mint-100 text-mint-600"><Check size={13} /></span>{item}</p>)}</div>
                      <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Button href="/appointment">Book This Service</Button><Button href="tel:+15550148290" variant="secondary"><Phone size={16} /> Ask a Question</Button></div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section-space bg-slate-50/70">
        <div className="container-site grid gap-8 md:grid-cols-3">
          {[['01','Tell us what you need','Book online or call. Sharing your concerns helps us prepare for your visit.'],['02','Meet your dentist','We listen, examine gently, and use digital tools when they add real value.'],['03','Choose your next step','You receive clear options, transparent costs, and time to make a confident decision.']].map(([number,title,copy]) => <div key={number} className="rounded-3xl bg-white p-8 shadow-card"><span className="text-sm font-black text-ocean-600">{number}</span><h3 className="mt-5 text-xl font-bold text-ink">{title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{copy}</p><ChevronRight className="mt-6 text-ocean-500" /></div>)}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
