"use client";

import type { CSSProperties, PointerEvent, ReactNode } from "react";

interface PointerPhotoProps {
  children: ReactNode;
  className?: string;
}

type DriftStyle = CSSProperties & {
  "--photo-drift-x"?: string;
  "--photo-drift-y"?: string;
};

export function PointerPhoto({ children, className }: PointerPhotoProps) {
  function updateDrift(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--photo-drift-x", `${-x * 18}px`);
    event.currentTarget.style.setProperty("--photo-drift-y", `${-y * 18}px`);
  }

  function resetDrift(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty("--photo-drift-x", "0px");
    event.currentTarget.style.setProperty("--photo-drift-y", "0px");
  }

  return (
    <div
      className={className}
      style={{ "--photo-drift-x": "0px", "--photo-drift-y": "0px" } as DriftStyle}
      onPointerMove={updateDrift}
      onPointerLeave={resetDrift}
    >
      {children}
    </div>
  );
}
