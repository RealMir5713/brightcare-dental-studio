import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
  arrow?: boolean;
};

export function Button({ href, children, variant = "primary", className = "", arrow = false }: ButtonProps) {
  const styles = {
    primary: "bg-ocean-600 text-white shadow-lg shadow-ocean-600/20 hover:-translate-y-0.5 hover:bg-ocean-700",
    secondary: "border border-slate-200 bg-white text-ink hover:border-ocean-300 hover:bg-ocean-50",
    light: "bg-white text-ink shadow-lg shadow-ink/10 hover:-translate-y-0.5 hover:bg-ocean-50"
  };

  return (
    <Link
      href={href}
      className={`focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold ${styles[variant]} ${className}`}
    >
      {children}
      {arrow && <ArrowRight size={17} strokeWidth={2.4} />}
    </Link>
  );
}
