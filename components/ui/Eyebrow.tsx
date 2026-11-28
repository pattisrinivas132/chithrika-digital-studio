import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: React.ReactNode;
  /** "dark" means the text sits on a dark surface. */
  tone?: "light" | "dark";
  className?: string;
}

export function Eyebrow({ children, tone = "light", className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "font-display text-[0.72rem] font-bold uppercase tracking-[0.06em]",
        tone === "dark" ? "text-gold" : "text-bronze",
        className,
      )}
    >
      {children}
    </p>
  );
}
