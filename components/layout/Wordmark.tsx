import Image from "next/image";

export function Wordmark({
  tone = "light",
  className,
  priority = false,
}: {
  tone?: "light" | "dark";
  className?: string;
  priority?: boolean;
}) {
  const src = tone === "dark" ? "/brand/logo-primary-light.svg" : "/brand/logo-primary.svg";

  return (
    <Image
      src={src}
      alt="Chithrika Digital Studio — Life in Frames."
      width={430}
      height={100}
      className={className ?? "h-10 w-auto sm:h-11"}
      priority={priority}
    />
  );
}
