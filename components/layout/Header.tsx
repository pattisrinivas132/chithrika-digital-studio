"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/layout/Wordmark";
import { bookingCta, mainLinks, serviceLinks } from "@/data/navigation";
import { cn } from "@/lib/utils";

const linkBase = "relative inline-flex min-h-11 items-center text-[0.8rem] font-semibold uppercase tracking-[0.16em] transition-colors";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const isHome = pathname === "/";
  const navigationText = "text-ivory";
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const servicesHoverTimerRef = useRef<number | null>(null);
  const servicesPointerTypeRef = useRef<string | null>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  const servicesActive = serviceLinks.some((l) => isActive(l.href));

  const closeAll = useCallback(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, []);

  const cancelServicesHoverClose = useCallback(() => {
    if (servicesHoverTimerRef.current !== null) {
      window.clearTimeout(servicesHoverTimerRef.current);
      servicesHoverTimerRef.current = null;
    }
  }, []);

  const scheduleServicesHoverClose = useCallback(() => {
    cancelServicesHoverClose();
    servicesHoverTimerRef.current = window.setTimeout(() => {
      if (!servicesRef.current?.contains(document.activeElement)) setServicesOpen(false);
      servicesHoverTimerRef.current = null;
    }, 160);
  }, [cancelServicesHoverClose]);

  useEffect(() => {
    let previousY = window.scrollY;
    let accumulatedDelta = 0;
    let hasScrolled = false;

    const initialSyncFrame = window.requestAnimationFrame(() => {
      if (hasScrolled) return;
      previousY = window.scrollY;
      setScrolled(previousY > 8);
      setNavHidden(false);
    });

    const onScroll = () => {
      hasScrolled = true;
      const currentY = window.scrollY;
      const delta = currentY - previousY;

      if (currentY <= 8) {
        setScrolled(false);
        setNavHidden(false);
        accumulatedDelta = 0;
      } else {
        setScrolled(true);
        accumulatedDelta += delta;
        if (accumulatedDelta > 10) {
          setNavHidden(true);
          accumulatedDelta = 0;
        } else if (accumulatedDelta < -10) {
          setNavHidden(false);
          accumulatedDelta = 0;
        }
      }

      previousY = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(initialSyncFrame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    window.addEventListener("popstate", closeAll);
    return () => window.removeEventListener("popstate", closeAll);
  }, [closeAll]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const onBreakpointChange = () => {
      if (desktopQuery.matches && mobileOpen) {
        document.querySelector<HTMLElement>('nav[aria-label="Primary"] a[href]')?.focus();
      } else if (!desktopQuery.matches && servicesOpen) {
        mobileMenuButtonRef.current?.focus();
      }
      closeAll();
    };
    desktopQuery.addEventListener("change", onBreakpointChange);
    return () => desktopQuery.removeEventListener("change", onBreakpointChange);
  }, [closeAll, mobileOpen, servicesOpen]);

  useEffect(() => () => cancelServicesHoverClose(), [cancelServicesHoverClose]);

  useEffect(() => {
    if (!servicesOpen && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (servicesOpen) servicesButtonRef.current?.focus();
      if (mobileOpen) mobileMenuButtonRef.current?.focus();
      setServicesOpen(false);
      setMobileOpen(false);
    };
    const onMobileNavKey = (e: KeyboardEvent) => {
      if (!mobileOpen || e.key !== "Tab" || !mobileNavRef.current) return;
      const focusable = Array.from(mobileNavRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === mobileMenuButtonRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (servicesOpen && servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        cancelServicesHoverClose();
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("keydown", onMobileNavKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("keydown", onMobileNavKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [servicesOpen, mobileOpen, cancelServicesHoverClose]);

  useEffect(() => {
    if (mobileOpen) mobileNavRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  const activeUnderline = (active: boolean) =>
    cn(
      "after:absolute after:inset-x-0 after:bottom-2 after:h-px after:bg-bronze after:transition-transform after:duration-300",
      active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
    );

  return (
    <header
      className={cn(
        "top-0 z-50 h-[88px] w-full px-3 pt-3 transition-[transform,background-color] duration-300 sm:px-6",
        isHome ? "fixed" : "sticky",
        isHome && scrolled ? "bg-charcoal/90 backdrop-blur-md" : "bg-transparent",
        mobileOpen && "z-[90]",
        navHidden && !mobileOpen ? "-translate-y-full pointer-events-none" : "",
      )}
      aria-hidden={navHidden && !mobileOpen}
      inert={navHidden && !mobileOpen}
    >
      <div
        className={cn(
          "mx-auto flex h-16 max-w-[88rem] items-center justify-between rounded-full border border-ivory/25 bg-charcoal/75 px-5 shadow-[0_12px_36px_-24px_rgba(23,43,64,0.5)] backdrop-blur-md transition-colors sm:px-8 lg:px-12",
        )}
      >
        <Link href="/" aria-label="CHITHRIKA DIGITAL STUDIO, home" onClick={closeAll}>
          <Wordmark tone="dark" priority />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          <Link
            href={mainLinks.home.href}
            onClick={closeAll}
            aria-current={isActive("/") ? "page" : undefined}
            className={cn(linkBase, activeUnderline(isActive("/")), navigationText)}
          >
            {mainLinks.home.label}
          </Link>

          <div
            ref={servicesRef}
            className="relative"
            onPointerEnter={(event) => {
              if (event.pointerType !== "mouse") return;
              servicesPointerTypeRef.current = "mouse";
              cancelServicesHoverClose();
              setServicesOpen(true);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") scheduleServicesHoverClose();
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                cancelServicesHoverClose();
                setServicesOpen(false);
              }
            }}
          >
            <button
              ref={servicesButtonRef}
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onPointerDown={(event) => {
                servicesPointerTypeRef.current = event.pointerType;
              }}
              onClick={(event) => {
                if (event.detail === 0 || servicesPointerTypeRef.current === "touch") {
                  setServicesOpen((open) => !open);
                } else {
                  setServicesOpen(true);
                }
                servicesPointerTypeRef.current = null;
              }}
              className={cn(linkBase, activeUnderline(servicesActive), "gap-2", navigationText)}
            >
              Services
              <span aria-hidden className={cn("text-xs transition-transform", servicesOpen && "rotate-180")}>
                ▾
              </span>
            </button>
            {servicesOpen && (
              <ul
                id="services-menu"
                onPointerEnter={(event) => {
                  if (event.pointerType !== "mouse") return;
                  cancelServicesHoverClose();
                  setServicesOpen(true);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse") scheduleServicesHoverClose();
                }}
                className="absolute left-1/2 top-full z-50 mt-2 w-72 -translate-x-1/2 rounded-2xl border border-charcoal/15 bg-ivory py-2 shadow-[0_18px_40px_-24px_rgba(23,43,64,0.45)]"
              >
                {serviceLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeAll}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className="block px-5 py-3 transition-colors hover:bg-beige/60"
                    >
                      <span className="block font-display text-xl text-charcoal">{link.label}</span>
                      <span className="block text-xs text-ink-soft">{link.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {[mainLinks.portfolio, mainLinks.about, mainLinks.contact].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeAll}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(linkBase, activeUnderline(isActive(link.href)), navigationText)}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href={bookingCta.href}
            onClick={closeAll}
            className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-ivory px-6 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-charcoal transition-colors hover:bg-gold"
          >
            {bookingCta.label}
          </Link>
        </nav>

        <button
          ref={mobileMenuButtonRef}
          type="button"
          className={cn(
            "inline-flex min-h-11 items-center gap-3 px-1 text-[0.78rem] font-semibold uppercase tracking-[0.16em] lg:hidden",
            navigationText,
          )}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? "Close" : "Menu"}
          <span aria-hidden className="flex w-6 flex-col gap-1.5">
            <span className={cn("h-px bg-current transition-transform", mobileOpen && "translate-y-[3.5px] rotate-45")} />
            <span className={cn("h-px bg-current transition-transform", mobileOpen && "-translate-y-[3.5px] -rotate-45")} />
          </span>
        </button>
      </div>

      {mobileOpen && (
        <nav
          ref={mobileNavRef}
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed inset-x-0 bottom-0 top-[88px] z-40 overflow-y-auto bg-ivory px-5 pb-12 pt-6 sm:px-8 lg:hidden"
        >
          <ul className="divide-y divide-charcoal/15 border-y border-charcoal/15">
            {[mainLinks.home].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeAll}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "flex min-h-14 items-center justify-between font-display text-3xl",
                    isActive(link.href) ? "text-bronze" : "text-charcoal",
                  )}
                >
                  {link.label}
                  <span aria-hidden className="text-base text-bronze">→</span>
                </Link>
              </li>
            ))}
            <li className="py-4">
              <p className="px-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-bronze">Services</p>
              <ul className="mt-1 divide-y divide-charcoal/10">
                {serviceLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeAll}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={cn(
                        "flex min-h-12 items-center justify-between font-display text-2xl",
                        isActive(link.href) ? "text-bronze" : "text-charcoal",
                      )}
                    >
                      {link.label}
                      <span aria-hidden className="text-base text-bronze">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            {[mainLinks.portfolio, mainLinks.about, mainLinks.contact].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeAll}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "flex min-h-14 items-center justify-between font-display text-3xl",
                    isActive(link.href) ? "text-bronze" : "text-charcoal",
                  )}
                >
                  {link.label}
                  <span aria-hidden className="text-base text-bronze">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={bookingCta.href}
            onClick={closeAll}
            className="mt-8 flex min-h-14 items-center justify-center rounded-full bg-charcoal text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-ivory"
          >
            {bookingCta.label}
          </Link>
        </nav>
      )}
    </header>
  );
}
