import { cloudinaryImageUrl } from "./lib/cloudinary";

type CloudinaryLoaderProps = {
  src: string;
  width: number;
  quality?: number;
};

export default function cloudinaryLoader({ src, width, quality }: CloudinaryLoaderProps) {
  return cloudinaryImageUrl(src, width, quality ?? "auto");
}
