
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
    <header className="fixed inset-x-0 top-0 z-50 bg-white">

      {/* Top information bar */}
      <div className="hidden border-b border-black/[0.07] bg-[#fafafa] md:block">
        <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between px-6 text-[10px] font-medium tracking-[0.12em] text-black/60 lg:px-12">

          <div className="flex items-center gap-5">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#037537]" />
              LAGOS COMMODITIES & FUTURES EXCHANGE
            </span>

            <span className="h-3 w-px bg-black/15" />

            <span>LAGOS, NIGERIA</span>
          </div>

          <div className="flex items-center gap-5">
            <Link
              href="/markets"
              className="transition-colors hover:text-[#037537]"
            >
              MARKET INFORMATION
            </Link>

            <span className="h-3 w-px bg-black/15" />

            <Link
              href="/contact"
              className="transition-colors hover:text-[#037537]"
            >
              GET IN TOUCH
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div
        className={cn(
          "border-b border-black/[0.08] bg-white transition-all duration-300",
          scrolled ? "shadow-lg shadow-black/[0.06]" : ""
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1440px] items-center justify-between px-5 transition-all duration-300 sm:px-8 lg:px-12",
            scrolled ? "h-[68px]" : "h-[82px]"
          )}
        >
          {/* LCFE logo */}
          <div className="shrink-0">
            <Logo />
          </div>

          {/* Desktop navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {NAV.map((item) => (
                <li key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    aria-current={active(item.href) ? "page" : undefined}
                    className={cn(
                      "relative inline-flex items-center gap-2 px-3.5 py-3 text-[12px] font-semibold tracking-wide transition-colors duration-200",
                      active(item.href)
                        ? "text-[#037537]"
                        : "text-black/80 hover:text-[#037537]"
                    )}
                  >
                    {item.label}

                    {item.children && (
                      <Chevron
                        width={13}
                        height={13}
                        className="opacity-60 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                      />
                    )}

                    {active(item.href) && (
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#037537]" />
                    )}
                  </Link>

                  {/* Dropdown */}
                  {item.children && (
                    <div className="invisible absolute left-0 top-full z-50 w-[260px] translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                      <div className="border border-black/[0.08] bg-white p-3 shadow-xl shadow-black/10">
                        <div className="mb-2 border-b border-black/[0.07] px-3 pb-3">
                          <p className="text-[9px] font-bold tracking-[0.16em] text-[#037537]">
                            EXPLORE LCFE
                          </p>
                          <p className="mt-1 text-xs text-black/50">
                            Discover more about the exchange
                          </p>
                        </div>

                        <ul>
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className="group/link flex items-center justify-between px-3 py-3 text-[12px] font-medium text-black/75 transition-colors hover:bg-[#037537]/[0.05] hover:text-[#037537]"
                              >
                                {child.label}
                                <span className="translate-x-[-4px] opacity-0 transition-all group-hover/link:translate-x-0 group-hover/link:opacity-100">
                                  →
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Right side actions */}
          <div className="hidden items-center gap-4 lg:flex">
            <div className="hidden xl:block">
              <p className="text-[9px] font-semibold tracking-[0.15em] text-black/40">
                HAVE AN ENQUIRY?
              </p>
              <p className="mt-0.5 text-[11px] font-semibold text-black">
                Talk to our team
              </p>
            </div>

            <Link
              href="/contact"
              className="group inline-flex h-11 items-center gap-4 bg-[#037537] px-5 text-[11px] font-bold tracking-[0.08em] text-white transition-all duration-200 hover:bg-[#025a2a]"
            >
              CONTACT US
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center border border-black/10 text-black transition-colors hover:border-[#037537] hover:text-[#037537] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <Close width={22} height={22} />
            ) : (
              <Menu width={22} height={22} />
            )}
          </button>
        </div>
      </div>

      {/* Market ticker */}
      <div className="border-b border-black/[0.06] bg-white">
        <TickerTape />
      </div>

      {/* Mobile navigation */}
      <div
        className={cn(
          "fixed inset-0 z-[-1] overflow-y-auto bg-white transition-all duration-300 lg:hidden",
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0"
        )}
        aria-hidden={!open}
      >
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="min-h-full px-6 pb-10 pt-36 sm:px-10"
        >
          <div className="mb-8 border-b border-black/10 pb-5">
            <p className="text-[10px] font-bold tracking-[0.18em] text-[#037537]">
              LAGOS COMMODITIES & FUTURES EXCHANGE
            </p>
            <p className="mt-2 text-sm text-black/50">
              Connecting markets. Creating opportunities.
            </p>
          </div>

          <ul>
            {NAV.map((item, index) => (
              <li
                key={item.href}
                className="border-b border-black/[0.08] py-4"
              >
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center justify-between font-display text-xl transition-colors hover:text-[#037537]",
                    active(item.href)
                      ? "text-[#037537]"
                      : "text-black"
                  )}
                >
                  <span>{item.label}</span>
                  <span className="text-sm text-black/30">
                    0{index + 1}
                  </span>
                </Link>

                {item.children && (
                  <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="text-[13px] text-black/55 transition-colors hover:text-[#037537]"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Link
              href="/contact"
              className="flex h-14 items-center justify-between bg-[#037537] px-5 text-xs font-bold tracking-[0.12em] text-white transition-colors hover:bg-[#025a2a]"
            >
              CONTACT THE EXCHANGE
              <span className="text-lg">→</span>
            </Link>
          </div>

          <div className="mt-10 border-t border-black/10 pt-5">
            <p className="text-[10px] font-semibold tracking-[0.14em] text-black/40">
              LAGOS, NIGERIA
            </p>
            <p className="mt-2 text-xs text-black/50">
              Lagos Commodities & Futures Exchange
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
