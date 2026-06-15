export type Palette = {
  name: string;
  backgroundColor: string;
  backgroundGradient: string;
  textColor: string;
  highlightColor: string;
  accentColor: string;
};

export const PALETTES: Palette[] = [
  {
    name: "luxury-purple",
    backgroundColor: "#FAFAFA",
    backgroundGradient:
      "radial-gradient(circle at 50% 30%, #FFFFFF 0%, #F5F3FF 45%, #EDE9FE 100%)",
    textColor: "#111111",
    highlightColor: "#9333EA",
    accentColor: "#E9D5FF",
  },
  {
    name: "finance-mono",
    backgroundColor: "#F4F4F5",
    backgroundGradient:
      "radial-gradient(circle at 50% 40%, #FFFFFF 0%, #F4F4F5 55%, #E4E4E7 100%)",
    textColor: "#0A0A0A",
    highlightColor: "#DC2626",
    accentColor: "#D4D4D8",
  },
  {
    name: "saas-blue",
    backgroundColor: "#F0F7FF",
    backgroundGradient:
      "linear-gradient(180deg, #EAF4FF 0%, #F8FBFF 42%, #FFFFFF 100%)",
    textColor: "#1E293B",
    highlightColor: "#2563EB",
    accentColor: "#BFDBFE",
  },
  {
    name: "editorial-warm",
    backgroundColor: "#FAFAF9",
    backgroundGradient:
      "radial-gradient(circle at 50% 30%, #FFFFFF 0%, #FAFAF9 50%, #F5F5F4 100%)",
    textColor: "#1C1917",
    highlightColor: "#B45309",
    accentColor: "#E7E5E4",
  },
  {
    name: "dark-premium",
    backgroundColor: "#0A0A0A",
    backgroundGradient:
      "radial-gradient(circle at 50% 35%, #171717 0%, #0A0A0A 60%, #000000 100%)",
    textColor: "#FAFAFA",
    highlightColor: "#F97316",
    accentColor: "#404040",
  },
];

const inferAutoPalette = (script: string): Palette => {
  const lower = script.toLowerCase();

  if (
    /property|bhk|tower|acre|real estate|kondapur|raghava|halo|residential|villa|triplex|facade|homes|hyderabad|gachibowli/.test(
      lower,
    )
  ) {
    return PALETTES[2];
  }
  if (/luxury|decoration|premium|diamond|marble|elegant/.test(lower)) {
    return PALETTES[0];
  }
  if (/economy|finance|money|dollar|rental|cash|auction|hoa|billion|million|crore/.test(lower)) {
    return PALETTES[1];
  }
  if (/engineering|precision|structural|blueprint|construction/.test(lower)) {
    return PALETTES[3];
  }

  return PALETTES[2];
};

export const pickPalette = (
  script: string,
  theme: "light" | "dark" | "purple" | "blue" | "auto" = "auto",
): Palette => {
  if (theme === "purple") return PALETTES[0];
  if (theme === "blue") return PALETTES[2];
  if (theme === "dark") return PALETTES[4];
  if (theme === "light") return PALETTES[3];
  return inferAutoPalette(script);
};
