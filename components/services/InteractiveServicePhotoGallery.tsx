"use client";

import Image from "next/image";
import { useState } from "react";
import type { ServicePhoto } from "@/data/service-page-photos";
import { cn } from "@/lib/utils";

export function InteractiveServicePhotoGallery({ photos }: { photos: ServicePhoto[] }) {
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null);

  return (
    <ol className="grid grid-cols-1 items-start gap-x-5 gap-y-8 sm:grid-cols-2 md:grid-cols-4">
      {photos.map((photo, index) => {
        const sequence = String(index + 1).padStart(2, "0");
        const isActive = activePhotoId === photo.id;
        const detailsId = `gallery-photo-description-${photo.id}`;

        return (
          <li key={photo.id} className="min-w-0">
            <figure>
              <button
                type="button"
                aria-label={`${isActive ? "Hide" : "Show"} details for ${photo.label}`}
                aria-expanded={isActive}
                aria-describedby={detailsId}
                onClick={() => setActivePhotoId(isActive ? null : photo.id)}
                className="group relative block aspect-[4/5] w-full overflow-hidden bg-[#142538] text-left"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  unoptimized={photo.src.startsWith("https://i.pinimg.com/")}
                  sizes="(min-width: 768px) 24vw, (min-width: 640px) 48vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transition-none"
                  style={{ objectPosition: photo.objectPosition }}
                />
                <div
                  className={cn(
                    "absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#101d2b]/95 via-[#101d2b]/45 to-[#101d2b]/15 p-3 text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:p-5",
                    isActive && "opacity-100",
                  )}
                >
                  <div className="mb-2 flex items-center gap-2 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-gold sm:mb-3 sm:text-[0.62rem] sm:tracking-[0.2em]">
                    <span>Sequence</span>
                    <span aria-hidden="true" className="h-px w-5 bg-gold/70 sm:w-8" />
                    <span>{sequence}</span>
                  </div>
                  <h3 className="font-display text-base font-light leading-tight sm:text-2xl">{photo.label}</h3>
                  <p id={detailsId} className="mt-1.5 text-[0.62rem] leading-relaxed text-beige sm:mt-2 sm:text-xs">
                    <span className="sr-only">Sequence {sequence}. </span>
                    {photo.alt}
                  </p>
                </div>
              </button>
              <figcaption className="mt-3 flex items-baseline gap-3 border-t border-charcoal/15 pt-2 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-charcoal sm:text-xs">
                <span className="shrink-0 text-bronze">{sequence}</span>
                <span>{photo.label}</span>
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ol>
  );
}
