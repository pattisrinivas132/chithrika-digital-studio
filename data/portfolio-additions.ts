import type { PortfolioCategory } from "@/data/portfolio";

export interface PortfolioPhotoAddition {
  id: string;
  category: PortfolioCategory;
  src: string;
  title: string;
  description: string;
  label: string;
  alt: string;
  objectPosition: string;
  dimensions: string;
  photographer: string;
  sourceUrl: string;
}

const sources = {
  reve: { photographer: "Reve Weddings · Pinterest", url: "https://in.pinterest.com/reveweddings/_tpd_social/" },
  danny: { photographer: "Danny Marshal · Pinterest", url: "https://in.pinterest.com/dannymarshal/pre-wedding/" },
  engagement: { photographer: "RMS Photography · Pinterest", url: "https://in.pinterest.com/rmsphotogrphy/engagement/" },
  events: { photographer: "RMS Photography · Pinterest", url: "https://in.pinterest.com/rmsphotogrphy/half-saree-ceremony/" },
  suresh: { photographer: "Suresh Kandipalli · Pinterest", url: "https://in.pinterest.com/photographybysureshkandipalli/outdoor-birthday-shoot/" },
  maternity: { photographer: "RMS Photography · Pinterest", url: "https://in.pinterest.com/rmsphotogrphy/maternity-shoot/" },
} as const;

const categoryFolders: Record<PortfolioCategory, string> = {
  Weddings: "weddings",
  "Pre-Wedding": "pre-wedding",
  Engagement: "engagement",
  "Events & Celebrations": "events-celebrations",
  "Baby & Milestones": "baby-milestones",
  "Maternity & Family": "maternity-family",
  "Solo Portraits": "solo-portraits",
  "Studio Services": "studio-services",
};

function photo(
  source: keyof typeof sources,
  category: PortfolioCategory,
  sequence: number,
  hash: string,
  width: number,
  height: number,
  title: string,
  description: string,
): PortfolioPhotoAddition {
  const folder = categoryFolders[category];
  const publicId = `${String(sequence).padStart(2, "0")}-${hash.slice(0, 8)}`;
  const sourceDetails = sources[source];

  return {
    id: `portfolio-${folder}-${publicId}`,
    category,
    src: `/images/portfolio/${folder}/${publicId}.jpg`,
    title,
    description,
    label: title,
    alt: description,
    objectPosition: "50% 42%",
    dimensions: `${width} × ${height}`,
    photographer: sourceDetails.photographer,
    sourceUrl: sourceDetails.url,
  };
}

export const portfolioPhotoAdditions: PortfolioPhotoAddition[] = [
  photo(
    "reve", "Weddings",
    1, "4dedcc0a35f90c281c84afc72ad08d44",
    3273, 4096,
    "Wedding ceremony · Family gathered", "Family gathers around the couple as a traditional wedding ritual unfolds.",
  ),
  photo(
    "reve", "Weddings",
    2, "63284e21de85e66bd70997a2fd532c68",
    2880, 3840,
    "Wedding procession · Color and flowers", "Guests walk together through a colorful outdoor wedding celebration.",
  ),
  photo(
    "reve", "Weddings",
    3, "6204c5e0b222bcbe11ef79e9b2d80d0b",
    2880, 3840,
    "Wedding portrait · A quiet glance", "The couple shares a close portrait in traditional wedding attire.",
  ),
  photo(
    "reve", "Weddings",
    4, "5b5bbd24253aebdc465646b79e55aa8b",
    3072, 4096,
    "Wedding ritual · Family blessing", "A bride and elder share a tender moment during the ceremony.",
  ),
  photo(
    "reve", "Weddings",
    5, "9f9f632ef5f6514584ca4968efb54825",
    3072, 4096,
    "Wedding portrait · Garden setting", "A couple stands together outside a home framed by greenery.",
  ),
  photo(
    "reve", "Weddings",
    6, "196380aed69ccc8f1fe40329a2708d69",
    1440, 1920,
    "Wedding procession · Flower-lined aisle", "Newlyweds walk together through a flower-lined passage.",
  ),
  photo(
    "reve", "Weddings",
    7, "70e3d3a9974f49e3b9b660d5de1d9e49",
    1440, 1920,
    "Wedding ritual · The bride", "The bride takes part in a traditional ritual surrounded by family.",
  ),
  photo(
    "reve", "Weddings",
    8, "77b1fc83b6915f565bba8b689d0bdf47",
    1440, 1920,
    "Wedding portrait · Close moment", "A bride and groom share a quiet moment during their celebration.",
  ),
  photo(
    "reve", "Weddings",
    9, "ce214a3db53a2fc791a9bd6cc8760515",
    1440, 1920,
    "Wedding ceremony · Garland exchange", "Family members exchange garlands during the wedding celebration.",
  ),
  photo(
    "reve", "Weddings",
    10, "acf5999fb757ccce0971cf60897ae8d7",
    1440, 1920,
    "Wedding gathering · Family", "Family and guests gather inside the wedding venue.",
  ),
  photo(
    "danny", "Pre-Wedding",
    1, "d30867bcebd0ea24e576f44b902c6c2d",
    1200, 2133,
    "Pre-wedding · At the shoreline", "A couple stands together against a sunset shoreline.",
  ),
  photo(
    "reve", "Pre-Wedding",
    2, "e9f94c7ddd7033b7516827a82c8403db",
    3072, 4096,
    "Pre-wedding · Open-air portrait", "A couple shares a relaxed portrait in a green landscape.",
  ),
  photo(
    "reve", "Pre-Wedding",
    3, "5eea66463df01c229f83db614c7570a6",
    3072, 4096,
    "Pre-wedding · Quiet close-up", "A couple shares an affectionate close-up portrait.",
  ),
  photo(
    "reve", "Pre-Wedding",
    4, "4d558a540fd60272d53702e6211fc0ac",
    1440, 1920,
    "Pre-wedding · Modern portrait", "A couple stands together for a modern outdoor portrait.",
  ),
  photo(
    "reve", "Pre-Wedding",
    5, "637e5b3adc555e75598f6f5665758f93",
    1440, 1870,
    "Pre-wedding · Monochrome connection", "A couple shares a close monochrome portrait.",
  ),
  photo(
    "reve", "Pre-Wedding",
    6, "6c2b011aeaf5818588bd7589c5074c97",
    1440, 1919,
    "Pre-wedding · Heritage setting", "A couple stands together against a weathered stone wall.",
  ),
  photo(
    "reve", "Pre-Wedding",
    7, "ed0961316a41b8b390412d0216b1c6b7",
    1440, 1920,
    "Pre-wedding · Close portrait", "A couple shares a close portrait in traditional attire.",
  ),
  photo(
    "reve", "Pre-Wedding",
    8, "75c9a32f19fb4c3657ae95ae76612e1c",
    1440, 1920,
    "Pre-wedding · Monochrome walk", "A couple walks together in a timeless black-and-white portrait.",
  ),
  photo(
    "reve", "Pre-Wedding",
    9, "b8bd1d403af783a57bde5d6ee7292c00",
    1440, 1920,
    "Pre-wedding · Architectural lines", "A couple pauses together on a heritage staircase.",
  ),
  photo(
    "reve", "Pre-Wedding",
    10, "cd35ff22d60ac5a7dd7a64cac7f8a78d",
    1440, 1920,
    "Pre-wedding · Shared laughter", "A couple shares a joyful close portrait in wedding attire.",
  ),
  photo(
    "reve", "Studio Services",
    1, "362fa270eadf7114bdd37277c140317f",
    2880, 3840,
    "Studio Services · Bridal close-up", "A close portrait highlights traditional jewelry and makeup.",
  ),
  photo(
    "reve", "Studio Services",
    2, "119ef48e9b7a71c0db27312d24eebc45",
    2425, 3233,
    "Studio Services · Grand entrance", "A couple walks together through a warmly lit venue.",
  ),
  photo(
    "reve", "Studio Services",
    3, "210c8274ff2b55ae746ab544d2652915",
    2823, 3764,
    "Studio Services · Mirror portrait", "A bride sits in a softly lit room with her reflection in view.",
  ),
  photo(
    "reve", "Studio Services",
    4, "8864b72a36f91c0b5ec3a9494ea59c79",
    3072, 4096,
    "Studio Services · Traditional details", "A close portrait captures a bride’s jewelry and expression.",
  ),
  photo(
    "reve", "Studio Services",
    5, "330e9cdc726a705194e8b80b0b4abc4f",
    3072, 4096,
    "Studio Services · Poolside portrait", "A bride stands beside the water in a simple white gown.",
  ),
  photo(
    "reve", "Studio Services",
    6, "b513590261e3ff7679f396fa7ef7b372",
    3072, 4096,
    "Studio Services · Flowing fabric", "A bride poses as a colorful veil moves through the frame.",
  ),
  photo(
    "reve", "Studio Services",
    7, "6bbb4c8521daaf98883ecb96ea3a7ef4",
    3274, 4096,
    "Studio Services · Behind the veil", "A bride is framed by a pale curtain in a quiet interior.",
  ),
  photo(
    "reve", "Studio Services",
    8, "0af01a756e5d5740ddcbe0392f6ea79c",
    1440, 1920,
    "Studio Services · Friends together", "Two women share a bright moment during the celebration.",
  ),
  photo(
    "reve", "Studio Services",
    9, "82449759728df0f752f7b837363d1240",
    1440, 1920,
    "Studio Services · Sunlit portrait", "A woman in a yellow sari poses against a quiet backdrop.",
  ),
  photo(
    "reve", "Studio Services",
    10, "2e3ee8d33baf7e0d610f8e4a2fa115d1",
    1440, 1920,
    "Studio Services · Ceremony moment", "A bride and groom share a close moment during a wedding ritual.",
  ),
  photo(
    "engagement", "Engagement",
    1, "efe823c240d444541f6a1ea70fd46599",
    2731, 4096,
    "Engagement · A bright portrait", "A woman in traditional attire poses beneath festive lights.",
  ),
  photo(
    "engagement", "Engagement",
    2, "4ba21990565c437ba766d0c3ff430531",
    2624, 3936,
    "Engagement · Monochrome portrait", "A smiling woman in traditional jewelry is photographed in black and white.",
  ),
  photo(
    "engagement", "Engagement",
    3, "875616d25d8a39d1272656282541bdec",
    2731, 4096,
    "Engagement · Evening colors", "A woman in richly colored attire poses in warm, low light.",
  ),
  photo(
    "engagement", "Engagement",
    4, "3e902ae737aa50110a319de888768244",
    2731, 4096,
    "Engagement · Celebration portrait", "A woman in a flowing pastel outfit poses beneath a floral canopy.",
  ),
  photo(
    "engagement", "Engagement",
    5, "37a200862acd69cbde5f0b7b2f0176f7",
    2731, 4096,
    "Engagement · Friends together", "Two women share a portrait in bright celebration attire.",
  ),
  photo(
    "engagement", "Engagement",
    6, "e4f7cf422745012d2f8c12f0a8960a43",
    2731, 4096,
    "Engagement · A playful moment", "A woman holds a small dog during a festive portrait.",
  ),
  photo(
    "engagement", "Engagement",
    7, "b743d9e57456d2bb4df3be5ab8ddf0f5",
    2731, 4096,
    "Engagement · A joyful pair", "Two women share a joyful moment at a family celebration.",
  ),
  photo(
    "engagement", "Engagement",
    8, "6b852ef9dc10598a4cd1eecc5fb2a317",
    2731, 4096,
    "Engagement · Traditional pair portrait", "Two women pose together in traditional celebration attire.",
  ),
  photo(
    "engagement", "Engagement",
    9, "5dd25039842dc3113e269c6a4c2e331a",
    2731, 4096,
    "Engagement · Warm portrait", "A woman in a traditional outfit poses in a warmly lit room.",
  ),
  photo(
    "engagement", "Engagement",
    10, "5e24ab4dc41b1cd6234b976f1472d46d",
    2624, 3936,
    "Engagement · A festive portrait", "A woman in orange silk poses beneath a bright floral arch.",
  ),
  photo(
    "events", "Events & Celebrations",
    1, "c337eea6a287937a000d390e267cb3a5",
    2731, 4096,
    "Celebration · Purple silk portrait", "A young woman in purple silk poses during a family celebration.",
  ),
  photo(
    "events", "Events & Celebrations",
    2, "bd3af5a3cc6f8797c1f8415a9247836e",
    2731, 4096,
    "Celebration · Traditional portrait", "A young woman in traditional attire poses beneath festive decorations.",
  ),
  photo(
    "events", "Events & Celebrations",
    3, "a4b328c76a6a7c895471dffe8e515189",
    2731, 4096,
    "Celebration · Pastel portrait", "A young woman in pastel silk is photographed at her celebration.",
  ),
  photo(
    "events", "Events & Celebrations",
    4, "8361c689a137ba7030381f766c4cf2ad",
    2731, 4096,
    "Celebration · Colorful silk", "A woman in purple and gold silk poses at a traditional event.",
  ),
  photo(
    "events", "Events & Celebrations",
    5, "05dfa0abb1996a31012737e890ce7095",
    2726, 4097,
    "Celebration · Turquoise portrait", "A young woman in turquoise silk poses beneath bright decorations.",
  ),
  photo(
    "events", "Events & Celebrations",
    6, "d4a480307cc97e10dc2d7d5b81823945",
    2725, 4096,
    "Celebration · Family together", "Family members share a portrait in colorful celebration attire.",
  ),
  photo(
    "events", "Events & Celebrations",
    7, "c3d521a05cdf6ee1d6f1cf1d4e240f30",
    2726, 4097,
    "Celebration · A joyful portrait", "A young woman smiles beneath a flower-filled celebration backdrop.",
  ),
  photo(
    "events", "Events & Celebrations",
    8, "59cb34a19cbf4eae450503ffc79206ff",
    2726, 4097,
    "Celebration · Warm colors", "A young woman in red and gold poses at a family event.",
  ),
  photo(
    "events", "Events & Celebrations",
    9, "24956b13d23b8879bfd9cb691448b13c",
    2731, 4096,
    "Celebration · Black and gold", "A woman in black and gold traditional attire poses at a celebration.",
  ),
  photo(
    "events", "Events & Celebrations",
    10, "551525455fbd704246e5856ed5c0ef78",
    2892, 3600,
    "Celebration · Together", "Two young people share a portrait in traditional attire.",
  ),
  photo(
    "events", "Solo Portraits",
    1, "1fde7dc2d99f6a41dde66e60854bc0d7",
    2731, 4096,
    "Solo portrait · Evening light", "A woman in traditional jewelry is softly lit against a dark background.",
  ),
  photo(
    "events", "Solo Portraits",
    2, "a04cf7a318db88f92e0d5b20842f8480",
    2731, 4096,
    "Solo portrait · Festive details", "A young woman smiles in traditional attire beneath flower decorations.",
  ),
  photo(
    "events", "Solo Portraits",
    3, "94b5253685dd696d872766b7f8804877",
    2731, 4096,
    "Solo portrait · Pink silk", "A woman in pink silk poses at a family celebration.",
  ),
  photo(
    "events", "Solo Portraits",
    4, "e5be7759c713d471daf6b78a0e2c3e94",
    2731, 4096,
    "Solo portrait · A quiet smile", "A woman smiles as she rests her chin on her hand.",
  ),
  photo(
    "events", "Solo Portraits",
    5, "9d0c23b2222948c0d2bfa0f2683b9921",
    2731, 4096,
    "Solo portrait · Close-up", "A close portrait highlights a joyful expression and traditional jewelry.",
  ),
  photo(
    "events", "Solo Portraits",
    6, "4215398a65b9feb9cb780eb272eb82b2",
    2731, 4096,
    "Solo portrait · Floral backdrop", "A woman poses beneath flowers in traditional celebration attire.",
  ),
  photo(
    "events", "Solo Portraits",
    7, "b401ca18050414a9c6361b16923d4de4",
    2731, 4096,
    "Solo portrait · Green and purple", "A woman in green and purple silk smiles during a family celebration.",
  ),
  photo(
    "events", "Solo Portraits",
    8, "f4124a9f838d77d2dbcf759a421a34e4",
    2731, 4096,
    "Solo portrait · Soft pink", "A young woman in a soft pink outfit poses beneath festive decorations.",
  ),
  photo(
    "events", "Solo Portraits",
    9, "4560c00abf82d9a6973850273f27b9e1",
    2726, 4097,
    "Solo portrait · Turquoise silk", "A woman in turquoise silk poses at a traditional celebration.",
  ),
  photo(
    "events", "Solo Portraits",
    10, "fae2365e5c5f62d08929ba58e5752c46",
    2726, 4097,
    "Solo portrait · Blue silk", "A woman in blue silk poses against a bright celebration backdrop.",
  ),
  photo(
    "suresh", "Baby & Milestones",
    1, "0a3b598dcfbcfbae2faa58ccd42d061e",
    4096, 2730,
    "Baby · A little birthday moment", "A toddler explores a small celebration setup outdoors.",
  ),
  photo(
    "suresh", "Baby & Milestones",
    2, "b20c74602028831cb72d0e930fea3ae4",
    4096, 2806,
    "Family · Relaxed together", "Parents and their child share a relaxed moment during an outdoor portrait.",
  ),
  photo(
    "suresh", "Baby & Milestones",
    3, "e1503897db3ce0ed11f6b8d829bf7072",
    4096, 2730,
    "Baby · A curious moment", "A child explores a colorful milestone setup in soft outdoor light.",
  ),
  photo(
    "suresh", "Baby & Milestones",
    4, "6d087009f8a0c0d1bf044b95b1c97e7c",
    4096, 2730,
    "Baby · Reaching for the decorations", "A toddler reaches toward the decorations during an outdoor portrait.",
  ),
  photo(
    "suresh", "Baby & Milestones",
    5, "a501017dfb347f9b24d2e9b0236a8b5d",
    4096, 2730,
    "Family · Up in the air", "Parents lift their child into the air during a playful family moment.",
  ),
  photo(
    "suresh", "Baby & Milestones",
    6, "c672000e246e0929aa61729512b8d44a",
    3200, 4000,
    "Mother and child · Close moment", "A mother holds her toddler close and smiles for the camera.",
  ),
  photo(
    "suresh", "Baby & Milestones",
    7, "c380500d274167e5ae6b536a0acd5bc1",
    3200, 4000,
    "Family · Resting together", "Parents and their child share an unhurried moment outdoors.",
  ),
  photo(
    "suresh", "Baby & Milestones",
    8, "52d330f96f49ccb78093c65901bbfc9f",
    3200, 4000,
    "Family · On the move", "Parents walk together with their child across an open field.",
  ),
  photo(
    "suresh", "Baby & Milestones",
    9, "e225dc16117d4cb967cc8f9a82647af0",
    3200, 4000,
    "Little steps · Family hands", "Parents guide their toddler by the hands during a milestone moment.",
  ),
  photo(
    "suresh", "Baby & Milestones",
    10, "5678b9858c8ce1368f18478f29e0a350",
    3200, 4000,
    "Baby · Bright-eyed portrait", "A baby looks toward the camera in a close, softly lit portrait.",
  ),
  photo(
    "maternity", "Maternity & Family",
    1, "77aaebcd247c3d889a54a2856056552c",
    2733, 4097,
    "Maternity · Monochrome silhouette", "An expectant mother pauses for a quiet black-and-white portrait.",
  ),
  photo(
    "maternity", "Maternity & Family",
    2, "1d917ca4e8e9acb43d9ba5a19541d6fa",
    2733, 4097,
    "Maternity · Soft pink light", "An expectant mother poses in a softly lit studio setting.",
  ),
  photo(
    "maternity", "Maternity & Family",
    3, "7c77ba9b4e4785b2683f640efe00672b",
    2733, 4097,
    "Maternity · By the curtains", "An expectant mother rests her hands on her belly in a bright interior.",
  ),
  photo(
    "maternity", "Maternity & Family",
    4, "1e52266a7ed28e91257bab56983a6492",
    2733, 4097,
    "Maternity · Together in green", "An expectant couple shares a close portrait in green.",
  ),
  photo(
    "maternity", "Maternity & Family",
    5, "9a7cb856920448a516f5a68c118f45ea",
    2733, 4096,
    "Maternity · Green portrait", "An expectant mother poses in a vivid green outfit.",
  ),
  photo(
    "maternity", "Maternity & Family",
    6, "9c6deeeed9bfa8fb42482a8c32efef27",
    2725, 4096,
    "Maternity · Open-air portrait", "An expectant couple shares a quiet moment in an open landscape.",
  ),
  photo(
    "maternity", "Maternity & Family",
    7, "8fae7f78f1f15991f0ed6ee2fbf0b498",
    2726, 4096,
    "Maternity · Under an umbrella", "An expectant mother smiles beneath a colorful umbrella outdoors.",
  ),
  photo(
    "maternity", "Maternity & Family",
    8, "e217405d4ff5f21a893dc75b8e9eae74",
    2725, 4096,
    "Maternity · A close embrace", "An expectant couple shares a tender moment outdoors.",
  ),
  photo(
    "maternity", "Maternity & Family",
    9, "70462d6b94eea0fea86909a018698b6c",
    2726, 4096,
    "Maternity · Garden path", "An expectant mother poses in a flowing magenta dress outdoors.",
  ),
  photo(
    "maternity", "Maternity & Family",
    10, "0d588822580acb20d8e3ab4418112533",
    2726, 4096,
    "Maternity · Together on the steps", "An expectant couple shares a gentle portrait on garden steps.",
  ),
];
