const cloudinaryFolder = "chithrika-photo-studio";

const duplicateImageAliases: Record<string, string> = {
  "/images/editorial/solo-portrait-color.webp": "/images/pinterest/rms/solo-purple-portrait.webp",
  "/images/india/baby-family-candid.webp": "/images/pinterest/rms/solo-natural-portrait.webp",
};

type CloudinaryResourceType = "image" | "video";

export function canonicalCloudinaryImagePath(src: string) {
  return duplicateImageAliases[src] ?? src;
}

function cloudinaryAssetUrl(src: string, resourceType: CloudinaryResourceType, transformations = "") {
  if (!src.startsWith("/images/")) return src;

  const canonicalSrc = resourceType === "image" ? canonicalCloudinaryImagePath(src) : src;
  const assetPath = canonicalSrc.slice("/images/".length);
  const hasSupportedExtension =
    resourceType === "image"
      ? assetPath.endsWith(".webp") || assetPath.endsWith(".jpeg") || assetPath.endsWith(".jpg") || assetPath.endsWith(".png")
      : assetPath.endsWith(".mp4");

  if (!hasSupportedExtension) {
    throw new Error(`Unsupported local ${resourceType} asset: ${src}`);
  }

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  if (!cloudName) {
    throw new Error("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME must be set to serve media from Cloudinary.");
  }

  const transformPath = transformations ? `${transformations}/` : "";
  return `https://res.cloudinary.com/${cloudName}/${resourceType}/upload/${transformPath}${cloudinaryFolder}/${assetPath}`;
}

export function cloudinaryImageUrl(src: string, width?: number, quality: number | "auto" = "auto") {
  const transformations = width
    ? `f_auto,c_limit,w_${width},q_${quality}`
    : `f_auto,q_${quality}`;
  return cloudinaryAssetUrl(src, "image", transformations);
}

export function cloudinaryVideoUrl(src: string) {
  return cloudinaryAssetUrl(src, "video", "q_auto:best");
}
