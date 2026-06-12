import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import type { Service } from "@/lib/data";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-7 shadow-card hover:-translate-y-1 hover:border-ocean-200 hover:shadow-lift sm:p-8">
      <div className={`grid size-14 place-items-center rounded-2xl ${service.accent}`}><Icon size={27} strokeWidth={1.8} /></div>
      <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-ocean-600">{service.short}</p>
      <h3 className="mt-2 text-xl font-bold tracking-[-0.02em] text-ink">{service.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{service.description}</p>
      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
        <span className="flex items-center gap-2 text-xs font-semibold text-slate-500"><Clock3 size={15} /> {service.duration}</span>
        <Link href={`/services#${service.slug}`} aria-label={`Learn about ${service.title}`} className="grid size-10 place-items-center rounded-full bg-slate-50 text-ink group-hover:bg-ocean-600 group-hover:text-white"><ArrowUpRight size={18} /></Link>
      </div>
    </article>
  );
}
