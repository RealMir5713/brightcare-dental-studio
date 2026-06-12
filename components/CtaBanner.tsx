import { CalendarCheck2, Phone } from "lucide-react";
import { Button } from "./Button";

export function CtaBanner() {
  return (
    <section className="container-site pb-16 sm:pb-20 lg:pb-28">
      <div className="relative overflow-hidden rounded-4xl bg-ink px-6 py-12 text-white shadow-lift sm:px-12 lg:flex lg:items-center lg:justify-between lg:px-16 lg:py-14">
        <div className="absolute -right-16 -top-24 size-72 rounded-full border-[45px] border-ocean-500/15" />
        <div className="relative max-w-2xl">
          <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-ocean-500/20 text-ocean-200"><CalendarCheck2 /></div>
          <h2 className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Ready for a healthier, more confident smile?</h2>
          <p className="mt-4 leading-7 text-slate-300">New patients are welcome. Tell us what you need and our friendly team will help you find the right next step.</p>
        </div>
        <div className="relative mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:flex-col xl:flex-row">
          <Button href="/appointment" variant="light">Book Appointment</Button>
          <a href="tel:+15550148290" className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white hover:bg-white/10"><Phone size={17} /> Call Clinic</a>
        </div>
      </div>
    </section>
  );
}
