import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRight } from "./Icons";

const variants = {
  gold: "bg-gold-400 text-forest-950 hover:bg-gold-300",
  outline: "border border-white/30 text-white hover:border-gold-400 hover:text-gold-300",
  dark: "bg-forest-900 text-white hover:bg-forest-700",
  line: "border border-forest-900/25 text-forest-900 hover:border-forest-900 hover:bg-forest-900 hover:text-white",
} as const;

export function Button({ href, children, variant = "gold", arrow = true, className }: {
  href: string; children: React.ReactNode; variant?: keyof typeof variants; arrow?: boolean; className?: string;
}) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300", variants[variant], className)}>
      {children}
      {arrow && <ArrowRight width={16} height={16} className="transition-transform duration-300 group-hover:translate-x-1" />}
    </Link>
  );
}
