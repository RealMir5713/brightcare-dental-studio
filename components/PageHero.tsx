import { ChevronRight, Home } from "lucide-react";
import Link from "next/link";

export function PageHero({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <section className="relative overflow-hidden bg-ocean-50 py-16 sm:py-20 lg:py-24">
      <div className="absolute -right-28 -top-36 size-96 rounded-full border-[70px] border-white/60" />
      <div className="absolute -bottom-24 left-[12%] size-56 rounded-full bg-mint-100/70 blur-3xl" />
      <div className="container-site relative">
        <div className="mb-8 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
          <Link href="/" aria-label="Home"><Home size={14} /></Link>
          <ChevronRight size={13} />
          <span className="text-ocean-700">{eyebrow}</span>
        </div>
        <h1 className="max-w-4xl text-4xl font-black leading-[1.08] tracking-[-0.04em] text-ink sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="body-copy mt-6 max-w-2xl">{copy}</p>
      </div>
    </section>
  );
}
