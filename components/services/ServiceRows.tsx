"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

export interface ServiceRowItem {
  title: string;
  summary: string;
  image?: string;
  imageAlt: string;
  href?: string;
}

interface ServiceRowsProps {
  items: ServiceRowItem[];
  tone?: "light" | "dark";
  className?: string;
}

const palettes = {
  light: {
    border: "border-charcoal/20",
    number: "text-bronze",
    title: "text-charcoal group-hover:text-bronze",
    summary: "text-ink-soft",
    thumbnail: "bg-beige",
    detailsBorder: "border-charcoal/25",
  },
  dark: {
    border: "border-ivory/25",
    number: "text-gold",
    title: "text-ivory group-hover:text-gold",
    summary: "text-beige/85",
    thumbnail: "bg-[#142538]",
    detailsBorder: "border-ivory/25",
  },
} as const;

export function ServiceRows({ items, tone = "light", className }: ServiceRowsProps) {
  const palette = palettes[tone];
  const instanceId = useId();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <ul className={cn("grid border-t", palette.border, className)}>
      {items.map((item, index) => {
        const expanded = activeIndex === index;
        const detailsId = `${instanceId}-service-${index}`;

        return (
          <li key={item.title} className={cn("border-b", palette.border)}>
            <div className="grid min-h-24 grid-cols-[2rem_minmax(0,1fr)_5rem] items-center gap-3 py-4 sm:min-h-28 sm:grid-cols-[2.5rem_minmax(0,1fr)_7rem] sm:gap-4 sm:py-5">
              <span aria-hidden className={cn("font-display text-xl sm:text-2xl", palette.number)}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                {item.href ? (
                  <Link href={item.href} className="group focus-visible:outline-offset-4">
                    <span className={cn("block font-display text-xl font-light leading-tight transition-colors sm:text-2xl", palette.title)}>
                      {item.title}
                    </span>
                  </Link>
                ) : (
                  <span className="block font-display text-xl font-light leading-tight sm:text-2xl">
                    {item.title}
                  </span>
                )}
              </span>
              <button
                type="button"
                aria-label={`${expanded ? "Hide" : "Show"} description for ${item.title}`}
                aria-controls={detailsId}
                aria-expanded={expanded}
                onClick={() => setActiveIndex(expanded ? null : index)}
                className={cn(
                  "group relative block h-16 w-full overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze sm:h-20",
                  palette.thumbnail,
                )}
              >
                {item.image && <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(min-width: 640px) 112px, 80px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                />}
                <span aria-hidden className="absolute inset-0 bg-charcoal/0 transition-colors group-hover:bg-charcoal/15 group-focus-visible:bg-charcoal/15" />
                <span aria-hidden className="absolute bottom-1 right-1 grid size-5 place-items-center bg-charcoal/85 text-xs font-semibold text-ivory">
                  {expanded ? "-" : "i"}
                </span>
              </button>
            </div>
            <div
              id={detailsId}
              role="region"
              aria-label={`${item.title} description`}
              hidden={!expanded}
              className={cn("mb-4 ml-8 border-l pl-4 sm:ml-10 sm:pl-5", palette.detailsBorder)}
            >
              <p className={cn("text-sm leading-relaxed", palette.summary)}>{item.summary}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
