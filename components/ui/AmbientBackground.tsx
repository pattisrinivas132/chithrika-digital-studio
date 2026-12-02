"use client";

import { useEffect, useRef } from "react";

type AmbientVariant = "hero" | "wedding" | "stories" | "atelier";

export function AmbientBackground({ variant }: { variant: AmbientVariant }) {
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;

    if (!("IntersectionObserver" in window)) {
      field.classList.remove("ambient-field--paused");
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      field.classList.toggle("ambient-field--paused", !entry.isIntersecting);
    }, { rootMargin: "80px 0px" });
    observer.observe(field);
    return () => observer.disconnect();
  }, []);

  return <div ref={fieldRef} aria-hidden="true" className={`ambient-field ambient-field--${variant} ambient-field--paused`} />;
}
