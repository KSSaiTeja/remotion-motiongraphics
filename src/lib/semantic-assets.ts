export type PngAsset = {
  id: string;
  path: string;
  keywords: string[];
  /** Crop full-frame reference PNGs to the hero object region */
  crop?: {
    imgWidth: number;
    imgHeight: number;
    offsetX: number;
    offsetY: number;
  };
};

/**
 * Bundled PNG library — each asset is tagged with script keywords.
 * The director picks assets by scoring keyword overlap with each script line.
 */
export const PNG_ASSET_LIBRARY: PngAsset[] = [
  {
    id: "diamond",
    path: "/assets/hero/diamond.png",
    keywords: [
      "luxury",
      "decoration",
      "premium",
      "diamond",
      "elegant",
      "isn't",
      "true",
      "high-end",
    ],
    crop: { imgWidth: 1080, imgHeight: 1920, offsetX: -200, offsetY: -520 },
  },
  {
    id: "monument",
    path: "/assets/hero/monument.png",
    keywords: [
      "engineering",
      "structural",
      "precision",
      "built",
      "cultivated",
      "monument",
      "wall",
      "craft",
    ],
    crop: { imgWidth: 1080, imgHeight: 1920, offsetX: -120, offsetY: -480 },
  },
  {
    id: "chess-king",
    path: "/assets/hero/chess-king.png",
    keywords: ["strategy", "through", "chess", "king", "planning", "tactics"],
    crop: { imgWidth: 1080, imgHeight: 1920, offsetX: -180, offsetY: -500 },
  },
  {
    id: "brain",
    path: "/assets/hero/brain.png",
    keywords: ["brain", "mind", "memory", "stick", "ideas", "think", "cognitive"],
    crop: { imgWidth: 1080, imgHeight: 1920, offsetX: -200, offsetY: -450 },
  },
  {
    id: "briefcase",
    path: "/assets/hero/briefcase.png",
    keywords: [
      "billion",
      "brand",
      "money",
      "cash",
      "dollar",
      "years",
      "business",
      "revenue",
      "million",
    ],
    crop: { imgWidth: 1080, imgHeight: 1920, offsetX: -150, offsetY: -420 },
  },
  {
    id: "coins-jar",
    path: "/assets/hero/coins-jar.png",
    keywords: ["economy", "scraps", "coins", "jar", "fighting", "wealth", "saving"],
    crop: { imgWidth: 1080, imgHeight: 1920, offsetX: -280, offsetY: -380 },
  },
  {
    id: "house",
    path: "/assets/hero/house.png",
    keywords: [
      "property",
      "triplex",
      "house",
      "home",
      "rental",
      "gachibowli",
      "introducing",
      "sprawling",
      "facade",
      "estate",
      "real",
    ],
    crop: { imgWidth: 1080, imgHeight: 1920, offsetX: -200, offsetY: -550 },
  },
  {
    id: "hourglass",
    path: "/assets/hero/hourglass.png",
    keywords: ["queue", "time", "hourglass", "transparent", "fair", "wait"],
    crop: { imgWidth: 1080, imgHeight: 1920, offsetX: -220, offsetY: -480 },
  },
  {
    id: "lightbulb",
    path: "/assets/hero/lightbulb.png",
    keywords: ["ideas", "content", "creative", "lightbulb", "light", "innovation"],
    crop: { imgWidth: 1080, imgHeight: 1920, offsetX: -300, offsetY: -500 },
  },
];

const PROPERTY_KEYWORDS = [
  "property",
  "triplex",
  "house",
  "home",
  "rental",
  "gachibowli",
  "introducing",
  "sprawling",
  "facade",
  "estate",
  "interior",
  "bedroom",
  "kitchen",
  "listing",
];

const tokenize = (text: string): string[] =>
  text
    .toLowerCase()
    .match(/[\w']+/g)
    ?.map((t) => t.replace(/['"]/g, "")) ?? [];

const scoreAsset = (text: string, asset: PngAsset): number => {
  const tokens = tokenize(text);
  const lower = text.toLowerCase();
  let score = 0;

  for (const keyword of asset.keywords) {
    if (lower.includes(keyword)) {
      score += keyword.length * 2;
    }
    for (const token of tokens) {
      if (token === keyword || token.includes(keyword) || keyword.includes(token)) {
        score += 3;
      }
    }
  }

  return score;
};

const isPropertyScene = (text: string): boolean => {
  const lower = text.toLowerCase();
  return PROPERTY_KEYWORDS.some((k) => lower.includes(k));
};

export type MatchedAssets = {
  primary: string;
  secondary?: string;
  primaryCrop?: PngAsset["crop"];
  secondaryCrop?: PngAsset["crop"];
  assetId: string;
  secondaryAssetId?: string;
  fromUserUpload: boolean;
};

export const matchAssetsToScript = (
  textSegment: string,
  userImageUrls: string[] = [],
  usedAssetIds: Set<string> = new Set(),
): MatchedAssets => {
  // User uploads win for property / listing scenes
  if (userImageUrls.length > 0 && isPropertyScene(textSegment)) {
    const index = usedAssetIds.size % userImageUrls.length;
    return {
      primary: userImageUrls[index],
      assetId: "user-upload",
      fromUserUpload: true,
    };
  }

  const ranked = PNG_ASSET_LIBRARY.map((asset) => ({
    asset,
    score: scoreAsset(textSegment, asset),
  }))
    .sort((a, b) => b.score - a.score)
    .filter((entry) => entry.score > 0);

  const primaryEntry =
    ranked.find((e) => !usedAssetIds.has(e.asset.id)) ?? ranked[0];

  if (primaryEntry && primaryEntry.score > 0) {
    const secondaryEntry = ranked.find(
      (e) =>
        e.asset.id !== primaryEntry.asset.id && !usedAssetIds.has(e.asset.id),
    );

    return {
      primary: primaryEntry.asset.path,
      secondary: secondaryEntry?.asset.path,
      primaryCrop: primaryEntry.asset.crop,
      secondaryCrop: secondaryEntry?.asset.crop,
      assetId: primaryEntry.asset.id,
      secondaryAssetId: secondaryEntry?.asset.id,
      fromUserUpload: false,
    };
  }

  // Fallback: first unused library asset, then any user upload
  const fallback =
    PNG_ASSET_LIBRARY.find((a) => !usedAssetIds.has(a.id)) ??
    PNG_ASSET_LIBRARY[0];
  const userFallback = userImageUrls[usedAssetIds.size % Math.max(userImageUrls.length, 1)];

  if (userImageUrls.length > 0 && userFallback) {
    return {
      primary: userFallback,
      assetId: "user-upload",
      fromUserUpload: true,
    };
  }

  return {
    primary: fallback.path,
    primaryCrop: fallback.crop,
    assetId: fallback.id,
    fromUserUpload: false,
  };
};

export const getAssetById = (id: string): PngAsset | undefined =>
  PNG_ASSET_LIBRARY.find((a) => a.id === id);
