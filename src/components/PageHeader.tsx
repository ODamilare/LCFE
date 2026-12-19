import Link from "next/link";
import { Backdrop } from "./Backdrop";
import { Container } from "./Container";

export function PageHeader({ eyebrow, title, intro, crumbs = [], image, children }: {
  eyebrow: string; title: string; intro?: string; crumbs?: { label: string; href?: string }[]; image?: string | null; children?: React.ReactNode;
}) {
  return (
    <header className="grain relative overflow-hidden bg-forest-950 pb-16 pt-40 text-white sm:pb-24 sm:pt-48">
      <Backdrop image={image} intensity={0.8} />
      <Container>
        <nav aria-label="Breadcrumb" className="mb-8 font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
          <Link href="/" className="hover:text-gold-300">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}> <span className="mx-1 text-white/30">/</span> {c.href ? <Link href={c.href} className="hover:text-gold-300">{c.label}</Link> : <span className="text-white/80">{c.label}</span>}</span>
          ))}
        </nav>
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h1 className="display max-w-4xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">{title}</h1>
        {intro && <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/70">{intro}</p>}
        {children && <div className="mt-10">{children}</div>}
      </Container>
    </header>
  );
}
