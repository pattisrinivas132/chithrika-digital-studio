"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

export interface BentoGalleryItem {
  id: number;
  title: string;
  desc: string;
  url: string;
  alt: string;
  moment: string;
  layout: "feature" | "portrait" | "detail";
  objectPosition?: string;
}

interface InteractiveBentoGalleryProps {
  mediaItems: BentoGalleryItem[];
  title: string;
  description: string;
  autoRotate?: boolean;
}

const layoutClasses: Record<BentoGalleryItem["layout"], string> = {
  feature: "col-span-12 row-span-4 md:col-span-8 md:row-span-4",
  portrait: "col-span-12 row-span-4 md:col-span-4 md:row-span-4",
  detail: "col-span-12 row-span-3 md:col-span-4 md:row-span-2",
};

export function InteractiveBentoGallery({ mediaItems, title, description, autoRotate = false }: InteractiveBentoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [rotation, setRotation] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const orderedItems = useMemo(
    () => mediaItems.map((_, index) => mediaItems[(index + rotation) % mediaItems.length]),
    [mediaItems, rotation],
  );
  const dialogOpen = activeIndex !== null;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery || !("IntersectionObserver" in window)) {
      setIsInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), { rootMargin: "100px 0px" });
    observer.observe(gallery);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoRotate || !isInView || isPaused || prefersReducedMotion || activeIndex !== null || mediaItems.length < 2) return;
    const timer = window.setInterval(() => {
      setRotation((current) => (current + 1) % mediaItems.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [activeIndex, autoRotate, isInView, isPaused, mediaItems.length, prefersReducedMotion]);

  useEffect(() => {
    if (!dialogOpen) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((index) => index === null ? 0 : (index + 1) % mediaItems.length);
      if (event.key === "ArrowLeft") setActiveIndex((index) => index === null ? 0 : (index - 1 + mediaItems.length) % mediaItems.length);
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (previousFocus?.isConnected) window.setTimeout(() => previousFocus.focus(), 240);
    };
  }, [dialogOpen, mediaItems.length]);

  const activeItem = activeIndex === null ? null : orderedItems[activeIndex];

  return (
    <>
      <div ref={galleryRef} className="grid grid-flow-row-dense grid-cols-12 auto-rows-[72px] gap-3 md:auto-rows-[94px] md:gap-4 lg:auto-rows-[108px]">
        {orderedItems.map((item, index) => {
          const slotLayout = mediaItems[index].layout;
          return <motion.button
            key={item.id}
            layout
            transition={{ layout: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } }}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`View ${item.title}: ${item.desc}`}
            className={`group relative isolate min-h-0 overflow-hidden bg-[#253d54] text-left outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-charcoal ${layoutClasses[slotLayout]}`}
          >
            <Image
              src={item.url}
              alt={item.alt}
              fill
              sizes={slotLayout === "feature"
                ? "(min-width: 1408px) 869px, (min-width: 768px) 63vw, calc(100vw - 40px)"
                : "(min-width: 1408px) 427px, (min-width: 768px) 30vw, calc(100vw - 40px)"}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] group-focus-visible:scale-[1.045]"
              style={{ objectPosition: item.objectPosition ?? "center" }}
            />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#101d2a]/90 via-[#101d2a]/12 to-transparent transition-colors duration-500 group-hover:from-[#101d2a]/75" />
            <span aria-hidden className="absolute inset-3 border border-ivory/0 transition-colors duration-500 group-hover:border-ivory/45 sm:inset-4" />
            <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-ivory/55 bg-charcoal/15 text-ivory backdrop-blur-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-ivory group-hover:text-charcoal">
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="absolute inset-x-0 bottom-0 p-4 text-ivory sm:p-5 lg:p-6">
              <span className="block text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-gold sm:tracking-[0.2em]">{String(item.id).padStart(2, "0")} / {item.moment}</span>
              <span className="mt-1 block max-w-[30rem] font-display text-xl leading-tight sm:text-2xl lg:text-3xl">{item.title}</span>
              <span className="mt-2 hidden max-w-md text-xs leading-relaxed text-ivory/80 sm:block">{item.desc}</span>
            </span>
          </motion.button>;
        })}
      </div>

      {autoRotate && (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={() => setIsPaused((paused) => !paused)}
            disabled={prefersReducedMotion}
            className="inline-flex min-h-11 items-center gap-2 border border-ivory/20 px-3 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-beige/90 transition-colors hover:border-ivory/50 hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-50 sm:tracking-[0.16em]"
            aria-label={prefersReducedMotion ? "Automatic gallery rotation disabled by reduced motion preference" : isPaused ? "Resume automatic gallery rotation" : "Pause automatic gallery rotation"}
          >
            <span aria-hidden>{prefersReducedMotion || isPaused ? "▶" : "Ⅱ"}</span>
            {prefersReducedMotion ? "Motion reduced" : isPaused ? "Resume slideshow" : "Pause slideshow"}
          </button>
        </div>
      )}

      <AnimatePresence>
        {activeItem && (
          <motion.div
            key="bento-lightbox"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} — ${title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b1420]/95 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.99 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative grid max-h-[88svh] w-full max-w-6xl overflow-hidden border border-ivory/15 bg-[#172b40] md:grid-cols-[1.45fr_0.55fr]"
            >
              <div className="relative min-h-[42svh] bg-[#101d2a] md:min-h-[74svh]">
                <Image
                  src={activeItem.url}
                  alt={activeItem.alt}
                  fill
                  sizes="(min-width: 768px) 70vw, 100vw"
                  className="object-contain"
                  style={{ objectPosition: activeItem.objectPosition ?? "center" }}
                />
              </div>
              <div className="relative flex min-h-52 flex-col justify-between p-6 text-ivory sm:p-9">
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-2xl text-ivory/80 transition-colors hover:bg-ivory hover:text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                  aria-label="Close gallery"
                >×</button>
                <div className="pt-8">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold sm:tracking-[0.24em]">{String(activeItem.id).padStart(2, "0")} / {activeItem.moment}</p>
                  <h3 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">{activeItem.title}</h3>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-beige">{activeItem.desc}</p>
                  <p className="mt-8 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-ivory/60 sm:tracking-[0.19em]">{description}</p>
                </div>
                <div className="mt-8 flex items-center justify-between border-t border-ivory/20 pt-4 text-[0.72rem] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.17em]">
                  <span className="text-ivory/65">{String((activeIndex ?? 0) + 1).padStart(2, "0")} <span className="px-1 text-gold">/</span> {String(mediaItems.length).padStart(2, "0")}</span>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => setActiveIndex(((activeIndex ?? 0) - 1 + mediaItems.length) % mediaItems.length)} className="flex h-10 w-10 items-center justify-center border border-ivory/25 text-lg transition-colors hover:bg-ivory hover:text-charcoal" aria-label="Previous photograph">←</button>
                    <button type="button" onClick={() => setActiveIndex(((activeIndex ?? 0) + 1) % mediaItems.length)} className="flex h-10 w-10 items-center justify-center border border-ivory/25 text-lg transition-colors hover:bg-ivory hover:text-charcoal" aria-label="Next photograph">→</button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
