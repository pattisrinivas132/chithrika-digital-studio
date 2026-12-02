import { portfolioPhotoAdditions } from "@/data/portfolio-additions";

export type ServicePhoto = {
  id: string;
  label: string;
  src: string;
  alt: string;
  objectPosition: string;
  photographer: string;
  sourceUrl: string;
};

export type ServicePhotoSet = {
  hero?: ServicePhoto;
  album: ServicePhoto[];
  deck: ServicePhoto[];
};

const sources = {
  danny: {
    name: "Danny Marshal · Pinterest",
    url: "https://in.pinterest.com/dannymarshal/pre-wedding/",
  },
  glare: {
    name: "Glare Art Wedding Photography · Pinterest",
    url: "https://in.pinterest.com/glareartweddingphotography/maternity-shoot/",
  },
  rajpal: {
    name: "Rajpal Productions · Pinterest",
    url: "https://in.pinterest.com/RajpalProductions1986/",
  },
  rms: {
    name: "RMS Photography · Pinterest",
    url: "https://in.pinterest.com/rmsphotogrphy/half-saree-ceremony/",
  },
  suresh: {
    name: "Suresh Kandipalli · Pinterest",
    url: "https://in.pinterest.com/photographybysureshkandipalli/outdoor-birthday-shoot/",
  },
} as const;

// The source hash identifies each reference photograph in Cloudinary.
function pin(
  source: keyof typeof sources,
  label: string,
  hash: string,
  alt: string,
  objectPosition = "50% 42%",
  existingAsset?: string,
): ServicePhoto {
  const account = sources[source];
  return {
    id: `${source}-${hash}`,
    label,
    src: existingAsset ?? `/images/reference/${hash}.jpg`,
    alt,
    objectPosition,
    photographer: account.name,
    sourceUrl: account.url,
  };
}

const baseServicePhotoSets: Record<string, ServicePhotoSet> = {
  preWedding: {
    hero: pin("danny", "Pre-wedding hero · selected portrait", "fecc02458afd6b5118ed82f94f49cd2f", "An engaged couple sharing a relaxed moment in a heritage courtyard", "50% 38%"),
    album: [
      pin("danny", "Pre-wedding · heritage portrait", "ded3881d1a2ffd2eac549fb13bc1e4da", "A couple together among the carved stone details of a heritage location", "50% 36%"),
      pin("danny", "Pre-wedding · temple setting", "7dc5f989bb5d0f2756cd99b66dc1b094", "A couple sharing a quiet portrait beneath historic stone arches", "50% 38%"),
      pin("danny", "Pre-wedding · riverside", "8123ccb0b2653a7d617e434bc904b2af", "A couple enjoying an unhurried portrait beside the water", "50% 42%"),
      pin("danny", "Pre-wedding · sunlit walk", "a6bd705ff67f17e9d563575688fc35ce", "A couple walking together along a quiet beach", "50% 46%"),
      pin("danny", "Pre-wedding · shore-side portrait", "abc6748c584fcf31b6e36bb108ce2667", "A couple sharing an unhurried portrait beside the sea", "50% 44%"),
    ],
    deck: [
      pin("danny", "Pre-wedding · open landscape", "5c7594ccff21dc1b738b789c64755689", "A couple together in an open landscape", "50% 48%"),
      pin("danny", "Pre-wedding · architecture", "dc368de1485eb6611ba1322b043ce222", "A couple photographed against old stone architecture", "50% 50%"),
      pin("danny", "Pre-wedding · garden portrait", "461e93e0e03a6f5bbc509c122b3a5d47", "An engaged couple together in a quiet garden setting", "50% 44%"),
      pin("danny", "Pre-wedding · relaxed portrait", "1b337559cd92e717282f2b805be99176", "A couple sharing a relaxed portrait together", "50% 44%"),
      pin("danny", "Pre-wedding · open beach", "45dc28623830c8d819bf94a65a159cde", "A couple together on a wide, quiet shoreline", "50% 48%"),
    ],
  },
  baby: {
    hero: pin("suresh", "Baby hero · family portrait", "a6de51eb7d3ccc5fc65633cae386bd15", "Parents holding their baby close during an outdoor family session", "50% 48%"),
    album: [
      pin("suresh", "Baby · held close", "0e0094d254ed1bef94bc4ae1e2509e44", "A father holding his baby close as the family shares a quiet moment", "50% 42%"),
      pin("suresh", "Milestone · family play", "b8f33abcd80493856a1760416ea296b7", "Parents playing with their child in a relaxed outdoor portrait", "50% 50%"),
      pin("suresh", "Milestone · first steps", "321b836e8c3e9ba87c1d0f8d03f6c35e", "A family walking together outdoors with their young child", "50% 46%", "/images/india/newborn-indian.webp"),
      pin("suresh", "Baby · bright eyes", "b71cdfbeefdbf3fe2c2e24a7185d4922", "A young child looking toward the camera in soft outdoor light", "50% 46%"),
      pin("suresh", "Baby · held by family", "9584b1342f254411276bd22c46a25228", "Parents holding their baby close during a relaxed family portrait", "50% 44%"),
    ],
    deck: [
      pin("suresh", "Family · together outdoors", "f5508b56fef3a4d71f345198fd0e0fe5", "Parents carrying their young child during a family session", "50% 46%"),
      pin("suresh", "Baby · curious moment", "dd52661b4c8cac2ad52b0d29040e2e38", "A toddler exploring the world during an outdoor portrait", "50% 45%"),
      pin("suresh", "Baby · little laugh", "a4331a2639b896298869fa06cc9451ef", "A smiling toddler photographed in a quiet outdoor setting", "50% 48%"),
      pin("suresh", "Family · playful afternoon", "eccee240bd85396fee0b83e07791e00f", "Parents and child relaxing together outdoors", "50% 50%"),
      pin("suresh", "Family · a small adventure", "9df50db64abea5081fddb081de187e5d", "A child exploring outdoors with both parents close by", "50% 48%"),
    ],
  },
  engagement: {
    hero: pin("rajpal", "Engagement hero · couple portrait", "c6147b1ca94c3cf45595b9eaf429e9b7", "An engaged couple smiling together beneath a colorful floral canopy", "50% 38%"),
    album: [
      pin("rajpal", "Engagement · traditional portrait", "3b8f95a1dd6ba1ffe3beea2196f68c0e", "A bride and groom sharing a bright traditional portrait", "50% 38%"),
      pin("rajpal", "Engagement · close moment", "3de941b7db5d5613f2ff7be20a8f963b", "A couple sharing a close moment in soft light", "50% 38%"),
      pin("rajpal", "Engagement · veil portrait", "e41968a91221811b6a3f53caf43492b5", "A couple sharing a gentle portrait beneath a bridal veil", "50% 40%"),
      pin("rajpal", "Engagement · evening together", "a27bd79d7109ff9bfa195030d980e9be", "A couple close together during a warmly lit celebration", "50% 40%"),
      pin("rajpal", "Engagement · sunlit portrait", "1e277da3993823975fb0f03306997f84", "An engaged couple sharing a bright, joyful portrait", "50% 42%"),
    ],
    deck: [
      pin("rajpal", "Engagement · garden portrait", "9f443f08ea2a83aede93880467c07f99", "A couple together in a green garden setting", "50% 40%"),
      pin("rajpal", "Engagement · laughter", "4c172b511a65260ed54d3c8efade26a3", "A couple sharing a joyful moment together", "50% 38%"),
      pin("rajpal", "Engagement · quiet embrace", "f99b0d41e57c8b1f1388c9b844cae2a4", "A couple sharing a quiet embrace in a monochrome portrait", "50% 42%", "/images/pinterest/rajpal/album-monochrome.webp"),
      pin("rajpal", "Engagement · wedding portrait", "e41b7f859f2fbe16f208563e09e4ff79", "A newlywed couple smiling together in traditional attire", "50% 40%"),
      pin("rajpal", "Engagement · black and white", "cc54e566d03c8d8b0e216a7ab8540134", "An engaged couple sharing a close monochrome portrait", "50% 42%"),
    ],
  },
  events: {
    hero: pin("rms", "Events hero · celebration portrait", "4c32f36e3106a85eae80029b7d243a19", "A young woman in colorful half-saree attire at her celebration", "50% 34%"),
    album: [
      pin("rms", "Events · flowers and silk", "b1699b973973a1f6364f1c5253cc8d9d", "A young woman smiling during a traditional half-saree ceremony", "50% 36%"),
      pin("rms", "Events · family portrait", "baa466f2325a9e528dc40f6a9e905275", "A portrait in traditional South Indian celebration attire", "50% 38%"),
      pin("rms", "Events · sisters together", "b17ce63af0b102090a6d720121d66af0", "Two young women sharing a portrait at a family celebration", "50% 40%"),
      pin("rms", "Events · white and gold silk", "ff874576ec220d01fb9c24ca2815dcaf", "A young woman in white and gold traditional attire at a celebration", "50% 38%"),
      pin("rms", "Events · purple silk portrait", "3c20ac71b11e806d6bd0b6eeceac81c8", "A young woman in purple silk at a traditional family celebration", "50% 38%"),
    ],
    deck: [
      pin("rms", "Events · bright portrait", "f9540a713ba9860913bb84c4934a2f63", "A young woman in vivid silk photographed at her celebration", "50% 34%"),
      pin("rms", "Events · ceremony light", "7aac54c78b750e4811cc0a0dbae685c6", "A young woman in traditional attire during a family celebration", "50% 34%"),
      pin("rms", "Events · celebration portrait", "1d0725b36516d8bdc71622e6229f8627", "A young woman posing in traditional South Indian attire", "50% 36%"),
      pin("rms", "Events · portrait with flowers", "9c279443d2dcf8b104aeeacd7a2e3459", "A celebration portrait framed by flowers and colorful silk", "50% 36%"),
      pin("rms", "Events · festive colors", "65bd9f35babc538646c09360c21c25cd", "A young woman in colorful traditional silk at her celebration", "50% 38%"),
    ],
  },
  maternity: {
    album: [
      pin("glare", "Maternity · together outdoors", "3007893d77c1460fbea3a9cda33579da", "An expectant couple sharing a tender moment in an open field", "50% 46%", "/images/india/maternity-littlevows.webp"),
      pin("glare", "Maternity · quiet connection", "5bf2b7c94b4f02a2af9f1aeeefd8cc93", "An expectant couple sharing a close, affectionate moment", "50% 42%"),
      pin("glare", "Maternity · beachside pause", "9f3dde054805480749b309a8b8f68633", "An expectant couple sharing a quiet moment beside the sea", "50% 46%"),
      pin("glare", "Maternity · held close", "c5674e60a66a33e9d4c12321f2fb8828", "An expectant couple sharing a close portrait on the beach", "50% 44%"),
      pin("glare", "Maternity · evening portrait", "ffa5f483d18cb591f643bf19d4b753a1", "An expectant couple sharing a soft outdoor portrait", "50% 44%"),
      pin("glare", "Maternity · garden portrait", "6499b90c903e22aeccb74135836c5874", "An expectant couple sharing a quiet portrait in a garden", "50% 42%"),
    ],
    deck: [
      pin("glare", "Maternity · open air", "41fa423271d06e1bd2564e24042d00e6", "An expectant mother enjoying a quiet moment outdoors", "50% 38%"),
      pin("glare", "Maternity · traditional portrait", "85435181b3ca42c9e0e386f6c54cb401", "An expectant mother in a traditional silk saree", "50% 40%"),
      pin("suresh", "Family · parents and little one", "c77f8266bb7bb073bb8adb18fb1914f2", "Parents sharing a relaxed outdoor portrait with their child", "50% 48%", "/images/pinterest/suresh/family-walk.webp"),
      pin("suresh", "Family · a quiet afternoon", "6704f3595b3a2139438205a4af7d28fc", "A family enjoying a calm moment together outdoors", "50% 46%"),
    ],
  },
  solo: {
    hero: pin("rms", "Solo hero · portrait with presence", "560db4dfc29a90b5bf4c9fcb3f6374b5", "A confident portrait in purple silk and traditional jewelry", "50% 38%"),
    album: [
      pin("rms", "Solo · traditional portrait", "e2908e329045c7e232fd255efc65a8dd", "A young woman in colorful South Indian celebration attire", "50% 38%"),
      pin("rms", "Solo · ceremonial portrait", "3e27f62a1fe2081992dbe2020df778a4", "A woman in traditional silk photographed at her ceremony", "50% 38%"),
      pin("rms", "Solo · coral silk portrait", "bc25acbc7302f8501b8cf070a3d169fe", "A woman in coral silk and traditional jewelry", "50% 38%"),
      pin("rms", "Solo · green silk portrait", "f0c7b6d161546fd9307215dcd2088d99", "A woman in green and purple silk at her celebration", "50% 38%"),
      pin("rms", "Solo · green and gold portrait", "2f73e9c859ee9de3cdccf907c771f5c4", "A woman in green and gold traditional silk", "50% 38%"),
    ],
    deck: [
      pin("rms", "Solo · expressive portrait", "fcbb6d21e3b80ff248fccfa5068101ed", "A young woman adjusting her jewelry before a portrait", "50% 40%"),
      pin("rms", "Solo · profile in silk", "361ed5e470b944d33be4d6bef7d837a4", "A softly lit profile portrait in traditional attire", "50% 36%"),
      pin("rms", "Solo · turquoise silk", "51cf243659a0029095c021e035b1f368", "A smiling woman in turquoise silk at a family celebration", "50% 38%"),
      pin("rms", "Solo · pink silk portrait", "79f0d31bf87f38594e1022846fdfbcfc", "A woman in vivid pink and green silk photographed at her ceremony", "50% 38%"),
      pin("rms", "Solo · festive portrait", "fa9027e1cba11202fddc04a8187e52d7", "A woman smiling in bright silk and traditional jewelry", "50% 38%"),
    ],
  },
  studio: {
    album: [
      pin("rajpal", "Studio · intimate portrait", "a72a9830496b75da0ff1b2c6f3b38f18", "A couple sharing a close portrait at an evening celebration", "50% 40%"),
      pin("rajpal", "Studio · printed story", "1b4ffb0130857349fddf633d90219762", "A newlywed couple together on a heritage staircase", "50% 42%"),
      pin("rajpal", "Studio · a quiet embrace", "1a5d3076ba403bbda78d1b997cb89c6b", "A couple sharing a close, quiet portrait", "50% 42%", "/images/editorial/engagement-story.webp"),
      pin("rajpal", "Studio · garden portrait", "89a51357612e6b0988cb468c814dab55", "A couple together in a green garden setting", "50% 42%"),
      pin("rajpal", "Studio · formal portrait", "62de51d6133c22fe9a862014476426ec", "A couple sharing a composed formal portrait", "50% 42%"),
    ],
    deck: [
      pin("rajpal", "Studio · portrait print", "7fd2d6704618c80d968ae63ebbc68a5e", "A couple walking together in traditional celebration attire", "50% 40%"),
      pin("rajpal", "Studio · framed memory", "c0ef355a60b31d52237aff2ba9397863", "A couple sharing a joyful portrait indoors", "50% 40%"),
      pin("rajpal", "Studio · evening together", "251c22e9045e2269bd284ace0a7c8971", "A couple sharing an evening portrait in formal attire", "50% 42%", "/images/pinterest/rajpal/album-evening.webp"),
      pin("rajpal", "Studio · celebration portrait", "343997fd33b1e35ea88a9e5ff2ecc70b", "A couple sharing a close portrait at their celebration", "50% 42%"),
      pin("rajpal", "Studio · quiet frame", "132ddb35b93d24a322f96d3ec6bb7335", "A couple sharing a soft monochrome portrait", "50% 42%"),
    ],
  },
};

function withPortfolioAdditions(set: ServicePhotoSet, category: string): ServicePhotoSet {
  const additions = portfolioPhotoAdditions
    .filter((photo) => photo.category === category)
    .map(({ id, label, src, alt, objectPosition, photographer, sourceUrl }) => ({
      id,
      label,
      src,
      alt,
      objectPosition,
      photographer,
      sourceUrl,
    }));

  if (additions.length !== 10) {
    throw new Error(`The ${category} gallery requires 10 new photographs; found ${additions.length}.`);
  }

  return {
    ...set,
    album: [...set.album, ...additions.slice(0, 5)],
    deck: [...set.deck, ...additions.slice(5)],
  };
}

export const servicePhotoSets: Record<string, ServicePhotoSet> = {
  preWedding: withPortfolioAdditions(baseServicePhotoSets.preWedding, "Pre-Wedding"),
  baby: withPortfolioAdditions(baseServicePhotoSets.baby, "Baby & Milestones"),
  engagement: withPortfolioAdditions(baseServicePhotoSets.engagement, "Engagement"),
  events: withPortfolioAdditions(baseServicePhotoSets.events, "Events & Celebrations"),
  maternity: withPortfolioAdditions(baseServicePhotoSets.maternity, "Maternity & Family"),
  solo: withPortfolioAdditions(baseServicePhotoSets.solo, "Solo Portraits"),
  studio: withPortfolioAdditions(baseServicePhotoSets.studio, "Studio Services"),
};

export const servicePageImages = Object.values(servicePhotoSets).flatMap((set) => [
  ...(set.hero ? [set.hero] : []),
  ...set.album,
  ...set.deck,
]);

for (const [name, set] of Object.entries(servicePhotoSets)) {
  const galleryCount = set.album.length + set.deck.length;
  if (galleryCount < 18 || galleryCount > 22) {
    throw new Error(`The ${name} service gallery must contain 18 to 22 ordered photographs; found ${galleryCount}.`);
  }
}

if (new Set(servicePageImages.map(({ src }) => src)).size !== servicePageImages.length) {
  throw new Error("Service pages must not reuse Pinterest photographs.");
}

const serviceImagesByLabel = new Map(servicePageImages.map((image) => [image.label, image]));

export function serviceImageForLabel(label: string) {
  return serviceImagesByLabel.get(label);
}
