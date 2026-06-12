import Link from "next/link";
import { Sparkle } from "lucide-react";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="focus-ring flex items-center gap-3 rounded-lg" aria-label="BrightCare Dental Studio home">
      <span className={`grid size-11 place-items-center rounded-2xl ${light ? "bg-white text-ocean-700" : "bg-ocean-600 text-white"}`}>
        <Sparkle size={23} fill="currentColor" strokeWidth={1.8} />
      </span>
      <span className="leading-none">
        <span className={`block text-lg font-black tracking-[-0.03em] ${light ? "text-white" : "text-ink"}`}>BrightCare</span>
        <span className={`mt-1 block text-[10px] font-bold uppercase tracking-[0.2em] ${light ? "text-ocean-200" : "text-slate-500"}`}>Dental Studio</span>
      </span>
    </Link>
  );
}
