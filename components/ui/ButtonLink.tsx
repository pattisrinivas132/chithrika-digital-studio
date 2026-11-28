import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "solid-light" | "outline-light";

const base =
  "inline-flex min-h-12 items-center justify-center px-7 text-[0.78rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300";

const variants: Record<Variant, string> = {
  solid: "bg-charcoal text-ivory hover:bg-bronze",
  outline: "border border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory",
  "solid-light": "bg-ivory text-charcoal hover:bg-beige",
  "outline-light": "border border-ivory/60 text-ivory hover:bg-ivory hover:text-charcoal",
};

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}

export function ButtonLink({ href, children, variant = "solid", className }: ButtonLinkProps) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
    </Link>
  );
}

export function TextLink({
  href,
  children,
  tone = "light",
  className,
}: {
  href: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.16em]",
        tone === "dark" ? "text-ivory" : "text-charcoal",
        className,
      )}
    >
      {children}
      <span aria-hidden className="h-px w-8 bg-current transition-all duration-300 group-hover:w-14" />
    </Link>
  );
}
