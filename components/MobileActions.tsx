import { CalendarDays, Phone } from "lucide-react";
import Link from "next/link";

export function MobileActions() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-lift backdrop-blur lg:hidden">
      <a href="tel:+15550148290" className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-3 text-sm font-bold text-ink">
        <Phone size={17} /> Call Clinic
      </a>
      <Link href="/appointment" className="flex items-center justify-center gap-2 rounded-xl bg-ocean-600 px-3 py-3 text-sm font-bold text-white">
        <CalendarDays size={17} /> Book Now
      </Link>
    </div>
  );
}
