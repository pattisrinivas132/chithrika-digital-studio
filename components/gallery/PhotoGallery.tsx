"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { portfolioCategories, type PortfolioCategory, type PortfolioItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const batchSize = 24;

interface PhotoGalleryProps {
  items: PortfolioItem[];
}

export function PhotoGallery({ items }: PhotoGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory | "All">("All");
  const [visibleCount, setVisibleCount] = useState(batchSize);
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const visibleItems =
    activeCategory === "All" ? items : items.filter((item) => item.category === activeCategory);
  const activeIndex = activeItem ? visibleItems.findIndex((item) => item.id === activeItem.id) : -1;
  const isOpen = activeItem !== null;

  useEffect(() => {
    if (!isOpen) return;

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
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

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!activeItem) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setActiveItem(null);
        return;
      }

      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const currentIndex = visibleItems.findIndex((item) => item.id === activeItem.id);
      if (currentIndex < 0) return;
      const nextIndex = currentIndex + (event.key === "ArrowRight" ? 1 : -1);
      const nextItem = visibleItems[nextIndex];
      if (nextItem) setActiveItem(nextItem);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeItem, visibleItems]);

  const navigate = (direction: -1 | 1) => {
    if (activeIndex < 0) return;
    const nextItem = visibleItems[activeIndex + direction];
    if (nextItem) setActiveItem(nextItem);
  };

  return (
    <>
      <section className="pb-20" aria-label="Photo gallery">
        <div className="mb-9 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible">
          {(["All", ...portfolioCategories] as const).map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setVisibleCount(batchSize);
                }}
                className={cn(
                  "min-h-11 shrink-0 rounded-full border px-5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] transition-colors",
                  isActive
                    ? "border-gold bg-gold text-charcoal"
                    : "border-ivory/30 text-ivory hover:border-gold hover:text-gold",
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <ul className="grid grid-cols-2 items-start gap-3 sm:gap-5 lg:grid-cols-3">
          {visibleItems.slice(0, visibleCount).map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setActiveItem(item)}
                aria-label={`View ${item.title}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden bg-[#142538] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <Image
                  src={item.src}
                  alt={item.description}
                  fill
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  sizes="(min-width: 1408px) 424px, (min-width: 1024px) 31vw, 46vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transition-none"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#101d2b]/90 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 p-5 text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-gold">
                    {item.category}
                  </span>
                  <span className="mt-1 block font-display text-2xl leading-tight">{item.title}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col items-center gap-3">
          <p className="text-sm text-beige" role="status">
            {Math.min(visibleCount, visibleItems.length)} of {visibleItems.length} photos
          </p>
          {visibleCount < visibleItems.length && (
            <button
              type="button"
              className="min-h-12 rounded-md border border-gold px-6 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-charcoal"
              onClick={() => setVisibleCount(count => count + batchSize)}
            >
              Show more photos
            </button>
          )}
        </div>
      </section>

      {activeItem && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="photo-gallery-dialog-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveItem(null);
          }}
          className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-[#101d2b]/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <div className="relative my-auto w-full max-w-5xl rounded-2xl bg-charcoal p-4 text-ivory shadow-2xl sm:p-7">
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label="Close image details"
              className="absolute right-6 top-6 z-10 inline-flex size-11 items-center justify-center rounded-full bg-charcoal/80 text-xl text-ivory ring-1 ring-ivory/40 transition-colors hover:bg-gold hover:text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              ×
            </button>
            <div className="relative mx-auto aspect-[4/5] max-h-[68svh] w-full max-w-[34rem] overflow-hidden bg-[#142538]">
              <Image
                src={activeItem.src}
                alt={activeItem.description}
                fill
                sizes="(min-width: 768px) 544px, 100vw"
                className="object-contain"
              />
              <button
                type="button"
                onClick={() => navigate(-1)}
                disabled={activeIndex <= 0}
                aria-label="Previous photograph"
                className="absolute left-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/70 bg-charcoal/90 text-xl text-ivory shadow-lg transition-colors hover:bg-gold hover:text-charcoal disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                onClick={() => navigate(1)}
                disabled={activeIndex < 0 || activeIndex >= visibleItems.length - 1}
                aria-label="Next photograph"
                className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/70 bg-charcoal/90 text-xl text-ivory shadow-lg transition-colors hover:bg-gold hover:text-charcoal disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
            <div className="mx-auto mt-5 max-w-[34rem]">
              <p className="sr-only" aria-live="polite" aria-atomic="true">
                Photograph {activeIndex + 1} of {visibleItems.length}
              </p>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold">
                {activeItem.category}
              </p>
              <h2 id="photo-gallery-dialog-title" className="mt-2 font-display text-3xl font-light sm:text-4xl">
                {activeItem.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-beige">{activeItem.description}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
