import { Clock3 } from "lucide-react";

const hours = [
  ["Monday", "8:00 AM – 6:00 PM"],
  ["Tuesday", "8:00 AM – 6:00 PM"],
  ["Wednesday", "9:00 AM – 7:00 PM"],
  ["Thursday", "8:00 AM – 6:00 PM"],
  ["Friday", "8:00 AM – 4:00 PM"],
  ["Saturday", "By appointment"],
  ["Sunday", "Closed"]
];

export function ClinicHours({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`rounded-3xl p-7 sm:p-8 ${dark ? "bg-ink text-white" : "border border-slate-100 bg-white text-ink shadow-card"}`}>
      <div className="flex items-center gap-3"><span className={`grid size-11 place-items-center rounded-xl ${dark ? "bg-white/10 text-ocean-200" : "bg-ocean-50 text-ocean-700"}`}><Clock3 size={22} /></span><h3 className="text-xl font-bold">Clinic Hours</h3></div>
      <div className={`mt-6 divide-y ${dark ? "divide-white/10" : "divide-slate-100"}`}>
        {hours.map(([day, time]) => <div key={day} className="flex justify-between gap-4 py-3 text-sm"><span className={dark ? "text-slate-300" : "text-slate-500"}>{day}</span><span className="text-right font-bold">{time}</span></div>)}
      </div>
      <p className={`mt-5 rounded-xl p-4 text-xs leading-5 ${dark ? "bg-white/5 text-slate-300" : "bg-mint-50 text-mint-600"}`}><strong>Dental emergency?</strong> Call us for same-day availability.</p>
    </div>
  );
}
