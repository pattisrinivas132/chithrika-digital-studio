import { portfolioPhotoAdditions } from "@/data/portfolio-additions";

/** Source and photographer details for the wedding page gallery images. */
const baseWeddingPageImages = [
  {
    id: "reve-wedding-hero",
    label: "Wedding hero · cinematic wide",
    src: "https://i.pinimg.com/originals/d7/97/fd/d797fd6e5e58f137d2697b17fbb6356b.jpg",
    alt: "Newlyweds sharing a joyful close portrait in South Indian wedding attire",
    objectPosition: "center 43%",
    dimensions: "3273 × 4096",
    photographer: "Reve Weddings · Pinterest",
    sourceUrl: "https://in.pinterest.com/reveweddings/_tpd_social/",
  },
  {
    id: "reve-cinema-still",
    label: "Cinematography · still frame",
    src: "https://i.pinimg.com/originals/66/e9/f6/66e9f6d8edc79a8090c6bc0246575f78.jpg",
    alt: "A bride and groom sharing a tender moment during their wedding ceremony",
    objectPosition: "center 42%",
    dimensions: "1440 × 1920",
    photographer: "Reve Weddings · Pinterest",
    sourceUrl: "https://in.pinterest.com/reveweddings/_tpd_social/",
  },
  {
    id: "reve-ceremony-wide",
    label: "Ceremony · wide",
    src: "https://i.pinimg.com/originals/d3/9f/87/d39f87cca94a94ec53a248dc67c37b16.jpg",
    alt: "Newlyweds exchanging garlands in a bright, joyful ceremony",
    objectPosition: "center 37%",
    dimensions: "1440 × 1920",
    photographer: "Reve Weddings · Pinterest",
    sourceUrl: "https://in.pinterest.com/reveweddings/_tpd_social/",
  },
  {
    id: "reve-wedding-close",
    label: "Wedding · close portrait",
    src: "https://i.pinimg.com/originals/7d/fb/37/7dfb371dbddf588bd249369ea83f30aa.jpg",
    alt: "A couple holding one another close during their wedding celebration",
    objectPosition: "center 42%",
    dimensions: "1440 × 1911",
    photographer: "Reve Weddings · Pinterest",
    sourceUrl: "https://in.pinterest.com/reveweddings/_tpd_social/",
  },
  {
    id: "reve-candid-laughter",
    label: "Wedding · candid laughter",
    src: "https://i.pinimg.com/originals/c4/5c/ce/c45cce31777974a05c16a2cee5a9c250.jpg",
    alt: "A newlywed couple sharing a happy moment together",
    objectPosition: "center 42%",
    dimensions: "1440 × 1920",
    photographer: "Reve Weddings · Pinterest",
    sourceUrl: "https://in.pinterest.com/reveweddings/_tpd_social/",
  },
  {
    id: "reve-family-blessing",
    label: "Gathering · family blessing",
    src: "https://i.pinimg.com/originals/65/1e/9b/651e9b2c39830591072fb38159e96f8f.jpg",
    alt: "A bride and groom surrounded by family during a wedding ritual",
    objectPosition: "center 40%",
    dimensions: "1440 × 1920",
    photographer: "Reve Weddings · Pinterest",
    sourceUrl: "https://in.pinterest.com/reveweddings/_tpd_social/",
  },
  {
    id: "reve-garland-detail",
    label: "Wedding · garland detail",
    src: "https://i.pinimg.com/originals/01/91/c4/0191c48cb9a42ecc3bf3f55735391663.jpg",
    alt: "Newlyweds sharing an affectionate moment in traditional wedding attire",
    objectPosition: "center 40%",
    dimensions: "1440 × 1920",
    photographer: "Reve Weddings · Pinterest",
    sourceUrl: "https://in.pinterest.com/reveweddings/_tpd_social/",
  },
  {
    id: "reve-couple-portrait",
    label: "Wedding · couple portrait",
    src: "https://i.pinimg.com/originals/f3/68/d8/f368d86ec5710f89f6bc0e1459d7b5bf.jpg",
    alt: "A couple sharing an affectionate portrait in soft wedding light",
    objectPosition: "center 42%",
    dimensions: "2880 × 3840",
    photographer: "Reve Weddings · Pinterest",
    sourceUrl: "https://in.pinterest.com/reveweddings/_tpd_social/",
  },
  {
    id: "reve-ceremony-portrait",
    label: "Wedding · ceremony portrait",
    src: "https://i.pinimg.com/originals/06/1f/08/061f08e2e765372364341a73347fa6b7.jpg",
    alt: "A bride and groom sharing a tender moment during a flower-filled ceremony",
    objectPosition: "center 42%",
    dimensions: "1440 × 1920",
    photographer: "Reve Weddings · Pinterest",
    sourceUrl: "https://in.pinterest.com/reveweddings/_tpd_social/",
  },
  {
    id: "reve-family-arrival",
    label: "Wedding · family arrival",
    src: "https://i.pinimg.com/originals/b8/c9/0c/b8c90cf9bf563c74b2e20d965e35fb97.jpg",
    alt: "A bride and groom arriving beneath a floral canopy with family around them",
    objectPosition: "center 42%",
    dimensions: "1440 × 1920",
    photographer: "Reve Weddings · Pinterest",
    sourceUrl: "https://in.pinterest.com/reveweddings/_tpd_social/",
  },
  {
    id: "reve-procession",
    label: "Wedding · procession",
    src: "https://i.pinimg.com/originals/73/4f/99/734f990200df2789d32509b5b2f02219.jpg",
    alt: "A bride and groom walking together through a traditional wedding gathering",
    objectPosition: "center 42%",
    dimensions: "1440 × 1920",
    photographer: "Reve Weddings · Pinterest",
    sourceUrl: "https://in.pinterest.com/reveweddings/_tpd_social/",
  },
  {
    id: "reve-family-procession",
    label: "Wedding · family procession",
    src: "https://i.pinimg.com/originals/9f/aa/3a/9faa3afa4675f956d0a80a59f702acd8.jpg",
    alt: "The newlyweds walking with their family during a South Indian wedding",
    objectPosition: "center 42%",
    dimensions: "1440 × 1920",
    photographer: "Reve Weddings · Pinterest",
    sourceUrl: "https://in.pinterest.com/reveweddings/_tpd_social/",
  },
] as const;

const additionalWeddingImages = portfolioPhotoAdditions
  .filter((image) => image.category === "Weddings")
  .map(({ id, label, src, alt, objectPosition, dimensions, photographer, sourceUrl }) => ({
    id,
    label,
    src,
    alt,
    objectPosition,
    dimensions,
    photographer,
    sourceUrl,
  }));

export const weddingPageImages = [...baseWeddingPageImages, ...additionalWeddingImages];

if (new Set(weddingPageImages.map(({ src }) => src)).size !== weddingPageImages.length) {
  throw new Error("Wedding page image placements must use unique Pinterest photographs.");
}

const byLabel = new Map<string, (typeof weddingPageImages)[number]>(
  weddingPageImages.map((image) => [image.label, image]),
);

function weddingPhoto(label: string) {
  const photo = byLabel.get(label);
  if (!photo) throw new Error(`Missing wedding photograph: ${label}`);
  return photo;
}

const additionalWeddingPhotos = additionalWeddingImages.map(({ label }) => weddingPhoto(label));

export const weddingShowcasePhotos = {
  album: [
    weddingPhoto("Ceremony · wide"),
    weddingPhoto("Wedding · ceremony portrait"),
    weddingPhoto("Wedding · close portrait"),
    weddingPhoto("Wedding · family arrival"),
    weddingPhoto("Wedding · candid laughter"),
    ...additionalWeddingPhotos.slice(0, 5),
  ],
  deck: [
    weddingPhoto("Gathering · family blessing"),
    weddingPhoto("Wedding · garland detail"),
    weddingPhoto("Wedding · procession"),
    weddingPhoto("Wedding · couple portrait"),
    weddingPhoto("Wedding · family procession"),
    ...additionalWeddingPhotos.slice(5),
  ],
};

const weddingGalleryPhotos = [...weddingShowcasePhotos.album, ...weddingShowcasePhotos.deck];
if (weddingGalleryPhotos.length < 18 || weddingGalleryPhotos.length > 22) {
  throw new Error(`The wedding gallery must contain 18 to 22 ordered photographs; found ${weddingGalleryPhotos.length}.`);
}
if (new Set(weddingGalleryPhotos.map(({ src }) => src)).size !== weddingGalleryPhotos.length) {
  throw new Error("The wedding animation gallery must use distinct photographs.");
}

export function weddingImageForLabel(label: string) {
  return byLabel.get(label);
}
