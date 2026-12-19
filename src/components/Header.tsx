"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { TickerTape } from "./TickerTape";
import { Chevron, Close, Menu } from "./Icons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open]);

  const active = (href: string) => path === href || (href !== "/" && path.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <TickerTape />
      <div className={cn("transition-all duration-500", scrolled || open ? "border-b border-white/10 bg-forest-950/92 backdrop-blur-md" : "bg-transparent")}>
        <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <Logo />
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((item) => (
                <li key={item.href} className="group relative">
                  <Link href={item.href} aria-current={active(item.href) ? "page" : undefined}
                    className={cn("inline-flex items-center gap-1 px-3.5 py-2 text-[13px] tracking-wide transition-colors hover:text-gold-300", active(item.href) ? "text-gold-300" : "text-white/85")}>
                    {item.label}
                    {item.children && <Chevron width={14} height={14} className="opacity-60 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />}
                  </Link>
                  {item.children && (
                    <div className="invisible absolute left-0 top-full min-w-[230px] pt-3 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      <ul className="border border-white/10 bg-forest-950/98 p-2 shadow-2xl backdrop-blur-md">
                        {item.children.map((c) => (
                          <li key={c.href}><Link href={c.href} className="block px-4 py-2.5 text-[13px] text-white/80 transition-colors hover:bg-white/5 hover:text-gold-300">{c.label}</Link></li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
              <li className="ml-3"><Link href="/contact" className="border border-gold-400/60 px-5 py-2.5 text-[13px] tracking-wide text-gold-300 transition-colors hover:bg-gold-400 hover:text-forest-950">Contact</Link></li>
            </ul>
          </nav>
          <button type="button" className="p-2 text-white lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
            {open ? <Close width={26} height={26} /> : <Menu width={26} height={26} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="fixed inset-0 -z-10 overflow-y-auto bg-forest-950 px-6 pb-12 pt-32 lg:hidden">
          <ul className="space-y-1">
            {NAV.map((item) => (
              <li key={item.href} className="border-b border-white/10 py-3">
                <Link href={item.href} className="display text-3xl text-white">{item.label}</Link>
                {item.children && (
                  <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                    {item.children.map((c) => <li key={c.href}><Link href={c.href} className="text-sm text-white/60 hover:text-gold-300">{c.label}</Link></li>)}
                  </ul>
                )}
              </li>
            ))}
            <li className="pt-6"><Link href="/contact" className="inline-block bg-gold-400 px-7 py-3.5 text-sm font-medium text-forest-950">Contact</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
