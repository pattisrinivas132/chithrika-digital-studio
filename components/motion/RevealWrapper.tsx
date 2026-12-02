export function Reveal({ children, className }: { children: React.ReactNode; className?: string; delay?: number; aboveFold?: boolean }) {
  return <div className={className}>{children}</div>;
}
