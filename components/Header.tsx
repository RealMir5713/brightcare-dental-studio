"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { Button } from "./Button";
const links = [["Home","/"],["Services","/services"],["Doctors","/doctors"],["Appointment","/appointment"],["Contact","/contact"]];
export function Header() {
  const pathname = usePathname(); const [open,setOpen] = useState(false); useEffect(()=>setOpen(false),[pathname]);
  return <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-xl">
    <div className="container-site flex h-20 items-center justify-between"><Logo />
      <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">{links.map(([label,href])=><Link key={href} href={href} className={`focus-ring rounded-full px-4 py-2.5 text-sm font-semibold ${pathname===href?"bg-ocean-50 text-ocean-700":"text-slate-600 hover:text-ink"}`}>{label}</Link>)}</nav>
      <div className="hidden items-center gap-4 lg:flex"><a href="tel:+15550148290" className="focus-ring flex items-center gap-2 rounded-full text-sm font-bold text-ink"><Phone size={17} className="text-mint-600" /> (555) 014-8290</a><Button href="/appointment">Book Appointment</Button></div>
      <button onClick={()=>setOpen(!open)} className="focus-ring grid size-11 place-items-center rounded-xl border border-slate-200 lg:hidden" aria-label={open?"Close menu":"Open menu"}>{open?<X />:<Menu />}</button>
    </div>
    {open&&<div className="border-t border-slate-100 bg-white px-5 pb-6 pt-4 shadow-card lg:hidden"><nav className="mx-auto flex max-w-7xl flex-col">{links.map(([label,href])=><Link key={href} href={href} className={`rounded-xl px-4 py-3.5 font-semibold ${pathname===href?"bg-ocean-50 text-ocean-700":"text-slate-700"}`}>{label}</Link>)}<a href="tel:+15550148290" className="mt-3 flex items-center justify-center gap-2 rounded-full border border-slate-200 px-5 py-3.5 text-sm font-bold"><Phone size={17}/> Call Clinic</a></nav></div>}
  </header>;
}
