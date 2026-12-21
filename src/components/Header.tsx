
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { TickerTape } from "./TickerTape";
import { Chevron, Close, Menu } from "./Icons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const path = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileExpanded(null);
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setMobileExpanded(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    path === href || (href !== "/" && path.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white">

      {/* TOP INFORMATION BAR */}
      <div className="hidden border-b border-[#E4EAE5] bg-[#F5F8F5] md:block">
        <Container className="flex h-[32px] items-center justify-between gap-6">

          <div className="flex items-center gap-5">
            <Link
              href="/market-data"
              className="flex shrink-0 items-center gap-2 text-[11px] font-extrabold tracking-[0.04em] text-[#174C2C] transition hover:text-[#037537]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#72A982] opacity-40" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#037537]" />
              </span>
              MARKET INFORMATION
            </Link>

            <span className="h-3.5 w-px shrink-0 bg-[#D7E0D8]" />

            <Link
              href="/regulation"
              className="whitespace-nowrap text-[11px] font-semibold text-[#58665D] transition hover:text-[#037537]"
            >
              Regulated by the Securities and Exchange Commission
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-4">
            <a
              href="mailto:info@lcfe.ng"
              className="whitespace-nowrap text-[11px] font-semibold text-[#58665D] transition hover:text-[#037537]"
            >
              info@lcfe.ng
            </a>

            <span className="h-3.5 w-px bg-[#D7E0D8]" />

            <a
              href="tel:+2349150009000"
              className="whitespace-nowrap text-[11px] font-semibold text-[#58665D] transition hover:text-[#037537]"
            >
              +234 915 000 9000
            </a>

            <Link
              href="/login"
              className="flex h-[25px] shrink-0 items-center gap-2 bg-[#E2EEE4] px-3 text-[10px] font-extrabold tracking-[0.05em] text-[#174C2C] transition hover:bg-[#D4E6D8]"
            >
              MEMBER PORTAL
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </Container>
      </div>

      {/* MAIN BRAND AND NAVIGATION */}
      <div
        className={cn(
          "relative border-b border-[#E7ECE8] bg-white transition-shadow duration-300",
          scrolled && "shadow-[0_8px_24px_rgba(15,45,27,0.08)]"
        )}
      >
        <Container
          className={cn(
            "flex items-center justify-between gap-4 transition-all duration-300 xl:gap-6",
            scrolled ? "h-[68px]" : "h-[76px]"
          )}
        >

          {/* BRAND */}
          <Link
            href="/"
            aria-label="LCFE homepage"
            className="relative -left-1 flex shrink-0 items-center sm:-left-2"
          >
            <Logo />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Primary navigation"
            className="hidden h-full min-w-0 flex-1 items-center justify-center lg:flex"
          >
            <ul className="flex h-full items-center justify-center whitespace-nowrap">
              {NAV.map((item) => (
                <li
                  key={item.href}
                  className="group static flex h-full shrink-0 items-center"
                >
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "relative flex h-full shrink-0 items-center gap-1.5 px-3 text-[14px] font-semibold tracking-[-0.01em] transition-colors xl:gap-2 xl:px-3.5 2xl:px-4",
                      isActive(item.href)
                        ? "text-[#037537]"
                        : "text-[#344139] hover:text-[#037537]"
                    )}
                  >
                    {item.label}

                    <Chevron
                      width={12}
                      height={12}
                      className="shrink-0 opacity-60 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                    />

                    {isActive(item.href) && (
                      <span className="absolute bottom-0 left-3 right-3 h-[3px] rounded-t-full bg-[#037537]" />
                    )}
                  </Link>

                  {/* DESKTOP MEGA MENU */}
                  <div className="invisible absolute left-0 right-0 top-full z-50 translate-y-1 border-t border-[#E7ECE8] bg-white opacity-0 shadow-[0_16px_32px_-14px_rgba(0,0,0,0.18)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">

                    <Container className="py-5">

                      <div className="mb-4 flex items-center justify-between gap-6 border-b border-[#E8EDE9] pb-3">
                        <div className="min-w-0">
                          <p className="text-[10px] font-extrabold tracking-[0.14em] text-[#037537]">
                            LAGOS COMMODITIES & FUTURES EXCHANGE
                          </p>

                          <div className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                            <h2 className="text-xl font-bold leading-tight tracking-tight text-[#123D27]">
                              {item.label}
                            </h2>

                            <p className="text-[12px] font-medium text-[#68766C]">
                              {item.description}
                            </p>
                          </div>
                        </div>

                        <Link
                          href={item.href}
                          className="inline-flex shrink-0 items-center gap-2 text-[12px] font-extrabold text-[#037537] transition hover:text-[#025A2A]"
                        >
                          View all
                          <span aria-hidden="true">↗</span>
                        </Link>
                      </div>

                      <div
                        className="grid gap-x-9"
                        style={{
                          gridTemplateColumns: `repeat(${item.groups.length}, minmax(0, 1fr))`,
                        }}
                      >
                        {item.groups.map((group) => (
                          <div key={group.title} className="min-w-0">
                            <h3 className="mb-2 border-b border-[#E9EEEA] pb-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#53645A]">
                              {group.title}
                            </h3>

                            <ul className="space-y-0.5">
                              {group.items.map((child) => (
                                <li key={child.href + child.label}>
                                  <Link
                                    href={child.href}
                                    className="group/link block rounded-sm px-2 py-2 transition-colors hover:bg-[#F5F8F5]"
                                  >
                                    <span className="block text-[14px] font-bold leading-tight text-[#263B30] group-hover/link:text-[#037537]">
                                      {child.label}
                                    </span>

                                    <span className="mt-1 block text-[11px] font-medium leading-relaxed text-[#68766C]">
                                      {child.description}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                    </Container>
                  </div>
                </li>
              ))}
            </ul>
          </nav>

          {/* CONTACT CTA */}
          <div className="hidden shrink-0 lg:block">
            <Link
              href="/contact"
              className="inline-flex h-[42px] items-center justify-center gap-2 bg-[#037537] px-5 text-[12px] font-extrabold tracking-[0.05em] text-white shadow-[0_5px_14px_rgba(3,117,55,0.14)] transition hover:-translate-y-0.5 hover:bg-[#025A2A]"
            >
              CONTACT US
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#DCE4DD] text-[#123D27] transition hover:border-[#037537] hover:bg-[#F5F8F5] hover:text-[#037537] lg:hidden"
          >
            {mobileOpen ? (
              <Close width={22} height={22} />
            ) : (
              <Menu width={22} height={22} />
            )}
          </button>

        </Container>
      </div>

      {/* MARKET TICKER */}
      <TickerTape />

      {/* MOBILE NAVIGATION */}
      <div
        id="mobile-nav"
        aria-hidden={!mobileOpen}
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-white transition-all duration-300 lg:hidden",
          scrolled ? "top-[116px]" : "top-[124px]",
          mobileOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        )}
      >
        <Container className="pb-8 pt-5">

          {/* MOBILE INTRO */}
          <div className="mb-4 border-b border-[#E8ECE9] pb-4">
            <p className="text-[11px] font-extrabold tracking-[0.13em] text-[#037537]">
              LAGOS COMMODITIES & FUTURES EXCHANGE
            </p>

            <p className="mt-1.5 text-[13px] font-medium leading-relaxed text-[#66736A]">
              Commodity trading, market information and exchange services.
            </p>
          </div>

          {/* MOBILE LINKS */}
          <ul className="divide-y divide-[#E8ECE9]">
            {NAV.map((item) => {
              const expanded = mobileExpanded === item.label;

              return (
                <li key={item.href} className="py-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        href={item.href}
                        className={cn(
                          "text-[16px] font-extrabold tracking-tight",
                          isActive(item.href)
                            ? "text-[#037537]"
                            : "text-[#203B2B]"
                        )}
                      >
                        {item.label}
                      </Link>

                      <p className="mt-0.5 text-[12px] font-medium leading-relaxed text-[#68766C]">
                        {item.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      aria-label={`${expanded ? "Collapse" : "Expand"} ${item.label}`}
                      aria-expanded={expanded}
                      onClick={() =>
                        setMobileExpanded(expanded ? null : item.label)
                      }
                      className="flex h-10 w-10 shrink-0 items-center justify-center text-[#526057]"
                    >
                      <Chevron
                        width={19}
                        height={19}
                        className={cn(
                          "transition-transform",
                          expanded && "rotate-180"
                        )}
                      />
                    </button>
                  </div>

                  {expanded && (
                    <div className="mt-3 space-y-4 border-l-2 border-[#DCEBDD] pl-4">
                      {item.groups.map((group) => (
                        <div key={group.title}>
                          <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#53645A]">
                            {group.title}
                          </p>

                          <ul className="space-y-2">
                            {group.items.map((child) => (
                              <li key={child.href + child.label}>
                                <Link
                                  href={child.href}
                                  className="group block rounded-sm py-0.5"
                                >
                                  <span className="block text-[14px] font-bold text-[#263B30] transition-colors group-hover:text-[#037537]">
                                    {child.label}
                                  </span>

                                  <span className="mt-0.5 block text-[12px] font-medium leading-relaxed text-[#68766C]">
                                    {child.description}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* MOBILE CONTACT CTA */}
          <Link
            href="/contact"
            className="mt-5 flex h-12 items-center justify-between bg-[#037537] px-4 text-[13px] font-extrabold tracking-wide text-white transition hover:bg-[#025A2A]"
          >
            CONTACT THE EXCHANGE
            <span aria-hidden="true">↗</span>
          </Link>

          {/* MOBILE CONTACT DETAILS */}
          <div className="mt-6 space-y-2.5 border-t border-[#E8ECE9] pt-5">
            <a
              href="mailto:info@lcfe.ng"
              className="block text-[13px] font-semibold text-[#526057]"
            >
              info@lcfe.ng
            </a>

            <a
              href="tel:+2349150009000"
              className="block text-[13px] font-semibold text-[#526057]"
            >
              +234 915 000 9000
            </a>

            <Link
              href="/login"
              className="block text-[13px] font-extrabold text-[#037537]"
            >
              Member Portal ↗
            </Link>
          </div>

        </Container>
      </div>
    </header>
  );
}
