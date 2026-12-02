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
  const [scrolled, setScrolled] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const isHome = pathname === "/";
  const navigationText = "text-ivory";
  const mobileNavRef = useRef<HTMLDialogElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  const servicesActive = isActive(mainLinks.services.href) || serviceLinks.some(link => isActive(link.href));

  const closeAll = useCallback(() => {
    if (mobileNavRef.current?.open) mobileNavRef.current.close();
    setMobileOpen(false);
  }, []);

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

      if (currentY <= 8 || !window.matchMedia("(min-width: 1024px)").matches) {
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
      setNavHidden(false);
      closeAll();
      if (desktopQuery.matches && mobileOpen) {
        document.querySelector<HTMLElement>('nav[aria-label="Primary"] a[href]')?.focus();

      }
    };
    desktopQuery.addEventListener("change", onBreakpointChange);
    return () => desktopQuery.removeEventListener("change", onBreakpointChange);
  }, [closeAll, mobileOpen]);

  useEffect(() => {
    const dialog = mobileNavRef.current;
    if (!mobileOpen || !dialog) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    dialog.querySelector<HTMLButtonElement>(".mobile-navigation-close")?.focus();
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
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

          <Link
            href={mainLinks.services.href}
            aria-current={isActive(mainLinks.services.href) ? "page" : servicesActive ? "location" : undefined}
            className={cn(linkBase, activeUnderline(servicesActive), navigationText)}
          >
            {mainLinks.services.label}
          </Link>

          {[mainLinks.about, mainLinks.contact].map((link) => (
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
          type="button"
          className="mobile-menu-trigger lg:hidden"
          aria-label="Open navigation menu"
          aria-haspopup="dialog"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen(true)}
        >
          Menu
          <span aria-hidden className="mobile-menu-icon"><span /><span /></span>
        </button>
      </div>

      {mobileOpen && (
        <dialog
          ref={mobileNavRef}
          id="mobile-nav"
          aria-label="Main navigation"
          className="mobile-navigation"
          onCancel={event => { event.preventDefault(); closeAll(); }}
          onClick={event => { if (event.target === event.currentTarget) closeAll(); }}
        >
          <div className="mobile-navigation-shell">
            <div className="mobile-navigation-heading">
              <Link href="/" aria-label="Chithrika Digital Studio, home" onClick={closeAll}>
                <Wordmark tone="dark" />
              </Link>
              <button className="mobile-navigation-close" type="button" aria-label="Close navigation menu" onClick={closeAll}>
                <span aria-hidden>×</span>
              </button>
            </div>
            <nav className="mobile-navigation-content" aria-label="Mobile">
              <ul className="mobile-navigation-primary">
                {[mainLinks.home, mainLinks.services, mainLinks.about, mainLinks.contact].map(link => (
                  <li key={link.href}>
                    <Link href={link.href} onClick={closeAll} aria-current={isActive(link.href) ? "page" : link === mainLinks.services && servicesActive ? "location" : undefined}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

            </nav>
            <div className="mobile-navigation-booking">
              <Link href={bookingCta.href} onClick={closeAll}>{bookingCta.label}</Link>
            </div>
          </div>
        </dialog>
      )}

    </header>
  );
}
