
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

const tones = {
  paper: "bg-paper text-ink",
  white: "bg-white text-ink",
  dark: "bg-forest-950 text-white",
  forest: "bg-forest-900 text-white",
} as const;

export function Section({
  tone = "paper",
  id,
  className,
  children,
}: {
  tone?: keyof typeof tones;
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-24 py-10 sm:py-12 lg:py-14",
        tones[tone],
        className
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  dark,
  className,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={cn("mb-7 max-w-2xl sm:mb-9", className)}>
      <p className="eyebrow mb-2.5">{eyebrow}</p>

      <h2
        className={cn(
          "display text-3xl leading-[1.1] tracking-tight sm:text-4xl",
          dark ? "text-white" : "text-forest-900"
        )}
      >
        {title}
      </h2>

      {intro && (
        <p
          className={cn(
            "mt-3 max-w-xl text-sm leading-6 sm:text-base sm:leading-7",
            dark ? "text-white/70" : "text-ink/70"
          )}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}
