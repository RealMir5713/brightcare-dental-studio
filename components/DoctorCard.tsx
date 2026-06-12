import { BadgeCheck } from "lucide-react";
import { Button } from "./Button";

type Doctor = {
  name: string;
  role: string;
  experience: string;
  bio: string;
  initials: string;
  colors: string;
  badge: string;
};

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card">
      <div className={`relative flex h-64 items-end justify-center overflow-hidden bg-gradient-to-br ${doctor.colors}`}>
        <div className="absolute left-7 top-7 rounded-full bg-white/80 px-3 py-1.5 text-xs font-bold text-ink shadow-sm backdrop-blur">{doctor.badge}</div>
        <div className="absolute right-6 top-6 size-20 rounded-full border-[14px] border-white/40" />
        <div className="grid size-40 translate-y-3 place-items-center rounded-t-[5rem] bg-white/65 text-5xl font-black tracking-[-0.06em] text-ocean-700 shadow-lg backdrop-blur-sm">
          {doctor.initials}
        </div>
      </div>
      <div className="p-7 sm:p-8">
        <div className="flex items-center gap-2"><h3 className="text-xl font-bold text-ink">{doctor.name}</h3><BadgeCheck size={18} className="text-ocean-600" /></div>
        <p className="mt-1 text-sm font-semibold text-ocean-700">{doctor.role}</p>
        <p className="mt-1 text-xs font-medium uppercase tracking-[0.1em] text-slate-400">{doctor.experience}</p>
        <p className="mt-5 text-sm leading-6 text-slate-600">{doctor.bio}</p>
        <Button href="/appointment" variant="secondary" className="mt-6 w-full">Book with {doctor.name.split(" ")[1]}</Button>
      </div>
    </article>
  );
}
