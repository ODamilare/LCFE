import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

const tones = { paper: "bg-paper text-ink", white: "bg-white text-ink", dark: "bg-forest-950 text-white", forest: "bg-forest-900 text-white" } as const;

export function Section({ tone = "paper", id, className, children }: { tone?: keyof typeof tones; id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={cn("relative scroll-mt-28 py-20 sm:py-28", tones[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, intro, dark, className }: { eyebrow: string; title: string; intro?: string; dark?: boolean; className?: string }) {
  return (
    <Reveal className={cn("mb-12 max-w-2xl sm:mb-16", className)}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className={cn("display text-4xl leading-[1.05] sm:text-5xl", dark ? "text-white" : "text-forest-900")}>{title}</h2>
      {intro && <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", dark ? "text-white/70" : "text-ink/70")}>{intro}</p>}
    </Reveal>
  );
}
