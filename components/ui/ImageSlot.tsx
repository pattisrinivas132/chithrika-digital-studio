import Image from "next/image";
import { getStudio } from "@/lib/studio/store";
import type { ImageTone } from "@/types/studio";
import { cn } from "@/lib/utils";
import { imageForLabel } from "@/data/editorial-images";
import { weddingImageForLabel } from "@/data/wedding-page-images";
import { serviceImageForLabel } from "@/data/service-page-photos";

interface ImageSlotProps {
  /** Fallback alt text when a caller supplies a custom image source. */
  alt: string;
  /** Short visible caption identifying the intended frame. */
  label: string;
  tone?: ImageTone;
  className?: string;
  /** Optional media-path override. Local image paths are delivered from Cloudinary. */
  src?: string;
  priority?: boolean;
  sizes?: string;
  hoverScale?: boolean;
}

export async function ImageSlot({ alt, label, className, src, priority, sizes = "100vw", hoverScale = false }: ImageSlotProps) {
  const editorialImage = imageForLabel(label);
  const weddingImage = weddingImageForLabel(label);
  const serviceImage = serviceImageForLabel(label);
  const imageSrc = src ?? weddingImage?.src ?? serviceImage?.src ?? editorialImage?.src;

  if (!imageSrc) {
    throw new Error(`No editorial image is assigned to the image slot “${label}”.`);
  }

  const photo = (await getStudio()).find(imageSrc);
  if (!photo) return null;

  return (
    <div className={cn("group relative overflow-hidden bg-beige", className)}>
      <Image
        src={photo.src}
        alt={photo.changed || photo.replaced ? photo.description : src || weddingImage || serviceImage ? alt : editorialImage?.description ?? alt}
        fill
        sizes={sizes}
        preload={priority}
        className={cn(
          "object-cover saturate-[0.92]",
          hoverScale && "transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:transform-none",
        )}
        style={{ objectPosition: weddingImage?.objectPosition ?? serviceImage?.objectPosition ?? editorialImage?.objectPosition }}
      />
    </div>
  );
}
