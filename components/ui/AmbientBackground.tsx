type AmbientVariant = "hero" | "wedding" | "stories" | "atelier";

export function AmbientBackground({ variant }: { variant: AmbientVariant }) {
  return <div aria-hidden="true" className={`ambient-field ambient-field--${variant}`} />;
}
