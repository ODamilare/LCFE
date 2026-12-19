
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
    const handleScroll = () => setScrolled(window.scrollY > 24);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  const active = (href: string) =>
    path === href || (href !== "/" && path.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <TickerTape />

      {/* Main navigation */}
      <div
        className={cn(
          "border-b border-white/10 bg-forest-950 transition-all duration-300",
          scrolled
            ? "shadow-xl shadow-black/20"
            : "shadow-md shadow-black/10"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1280px] items-center justify-between px-5 transition-all duration-300 sm:px-8 lg:px-10",
            scrolled ? "h-[62px]" : "h-[72px]"
          )}
        >
          <Logo />

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((item) => (
                <li key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    aria-current={active(item.href) ? "page" : undefined}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2.5 text-[13px] font-medium tracking-wide transition-all duration-200 hover:bg-white/5 hover:text-gold-300",
                      active(item.href)
                        ? "text-gold-300"
                        : "text-white/85"
                    )}
                  >
                    {item.label}

                    {item.children && (
                      <Chevron
                        width={14}
                        height={14}
                        className="opacity-60 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                      />
                    )}
                  </Link>

                  {item.children && (
                    <div className="invisible absolute left-0 top-full min-w-[240px] pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <ul className="border border-white/10 bg-forest-950 p-2 shadow-2xl shadow-black/30">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              className="block rounded-sm px-4 py-3 text-[13px] text-white/75 transition-colors hover:bg-white/5 hover:text-gold-300"
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}

              <li className="ml-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center border border-gold-400/70 bg-gold-400 px-5 py-2.5 text-[13px] font-semibold tracking-wide text-forest-950 transition-all duration-200 hover:border-gold-300 hover:bg-gold-300"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            className="rounded-sm border border-white/15 p-2.5 text-white transition-colors hover:border-gold-400/50 hover:text-gold-300 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? (
              <Close width={24} height={24} />
            ) : (
              <Menu width={24} height={24} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed inset-0 -z-10 overflow-y-auto border-t border-white/10 bg-forest-950 px-6 pb-12 pt-32 lg:hidden"
        >
          <ul className="space-y-1">
            {NAV.map((item) => (
              <li key={item.href} className="border-b border-white/10 py-4">
                <Link
                  href={item.href}
                  className={cn(
                    "block font-display text-2xl transition-colors hover:text-gold-300",
                    active(item.href)
                      ? "text-gold-300"
                      : "text-white"
                  )}
                >
                  {item.label}
                </Link>

                {item.children && (
                  <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          className="text-sm text-white/60 transition-colors hover:text-gold-300"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}

            <li className="pt-7">
              <Link
                href="/contact"
                className="inline-flex bg-gold-400 px-7 py-3.5 text-sm font-semibold text-forest-950 transition-colors hover:bg-gold-300"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
