"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { faqs } from "@/lib/data";

export function Faq({ limit }: { limit?: number }) {
  const [open, setOpen] = useState(0);
  const visible = limit ? faqs.slice(0, limit) : faqs;
  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {visible.map((faq, index) => (
        <div key={faq.question}>
          <button
            type="button"
            onClick={() => setOpen(open === index ? -1 : index)}
            className="focus-ring flex w-full items-center justify-between gap-4 rounded-lg py-5 text-left font-bold text-ink sm:py-6 sm:text-lg"
            aria-expanded={open === index}
          >
            {faq.question}
            <ChevronDown className={`shrink-0 text-ocean-600 ${open === index ? "rotate-180" : ""}`} />
          </button>
          {open === index && <p className="max-w-3xl pb-6 pr-8 text-sm leading-7 text-slate-600 sm:text-base">{faq.answer}</p>}
        </div>
      ))}
    </div>
  );
}
