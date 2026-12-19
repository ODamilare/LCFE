import { cn } from "@/lib/utils";
export function SampleBadge({ label = "Sample data", className }: { label?: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 border border-gold-400/50 bg-gold-400/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-gold-400", className)}>
      <span className="h-1.5 w-1.5 rounded-full bg-gold-400 animate-pulseDot" aria-hidden />
      {label}
    </span>
  );
}
