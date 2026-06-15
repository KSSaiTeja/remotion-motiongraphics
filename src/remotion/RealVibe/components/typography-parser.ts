export type SplitSerifParts = {
  lead: string;
  serif: string;
  script: string;
};

export type StatStackParts = {
  pre: string;
  stat: string;
  heroWord: string;
  subline: string;
  footer: string;
};

export type LuxurySplitParts = {
  lead: string;
  accent: string;
};

const capitalizeWords = (value: string) =>
  value.replace(/\b\w/g, (c) => c.toUpperCase());

export const parseSplitSerif = (
  text: string,
  highlights: string[],
): SplitSerifParts => {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length <= 2) {
    return {
      lead: words[0] ?? "",
      serif: words[1] ?? "",
      script: highlights[0] ?? "",
    };
  }

  const script = highlights[0] ?? words[words.length - 1] ?? "";
  const serifWords = words.slice(1, Math.max(2, words.length - 1));
  return {
    lead: words[0] ?? "",
    serif: serifWords.join(" ") || words.slice(1, 3).join(" "),
    script,
  };
};

export const parseStatStack = (text: string): StatStackParts => {
  const words = text.split(/\s+/).filter(Boolean);
  const statIndex = words.findIndex((w) => /\d/.test(w));

  if (statIndex === -1) {
    return {
      pre: words.slice(0, 2).join(" ").toUpperCase(),
      stat: words[2] ?? words[0] ?? "",
      heroWord: (words.slice(3, 5).join(" ") || words[words.length - 1]) ?? "brand",
      subline: words.slice(5).join(" "),
      footer: "",
    };
  }

  const pre = words.slice(0, statIndex).join(" ");
  const statToken = words[statIndex];
  const afterStat = words.slice(statIndex + 1);
  const unitWords: string[] = [];
  const heroWords: string[] = [];

  for (const word of afterStat) {
    if (/^(dollar|dollars|billion|million|acre|acres|years|year|bhk|towers?|floors?)$/i.test(word)) {
      unitWords.push(word);
    } else if (heroWords.length < 2) {
      heroWords.push(word);
    }
  }

  const heroWord = heroWords[0]?.toLowerCase() ?? afterStat[0]?.toLowerCase() ?? "brand";
  const sublineRaw = afterStat.slice(heroWords.length + unitWords.length).join(" ");
  const subline =
    sublineRaw ||
    (afterStat.length > 0
      ? `In ${capitalizeWords(afterStat.slice(-3).join(" "))}`
      : "In Under 6 Years");

  return {
    pre: `${pre} ${statToken} ${unitWords.join(" ")}`.trim().toUpperCase(),
    stat: statToken,
    heroWord,
    subline: capitalizeWords(subline),
    footer: "",
  };
};

export const parseLuxurySplit = (text: string): LuxurySplitParts => {
  const lower = text.toLowerCase();
  const splitters = [" isn't ", " is not ", " are not ", " isn't "];
  for (const splitter of splitters) {
    const idx = lower.indexOf(splitter.trim() === "isn't" ? " isn't " : splitter);
    if (idx > -1) {
      return {
        lead: text.slice(0, idx + (splitter.includes("isn't") ? 6 : splitter.length)).trim(),
        accent: text.slice(idx + splitter.length).trim(),
      };
    }
  }

  const words = text.split(/\s+/);
  if (words.length >= 3) {
    return {
      lead: words.slice(0, 2).join(" "),
      accent: words.slice(2).join(" "),
    };
  }

  return { lead: text, accent: words[words.length - 1] ?? "" };
};

export const quoteForSegment = (text: string, position: "top" | "bottom"): string => {
  const lower = text.toLowerCase();
  if (/economy|wealth|money|scrap|dollar|finance/.test(lower)) {
    return position === "top"
      ? "Wealth is rarely created by fighting over what already exists."
      : "It's created by building something new that didn't exist before.";
  }
  if (/property|luxury|decoration|precision|engineering|brand/.test(lower)) {
    return position === "top"
      ? "True luxury isn't decoration."
      : "It is built from precision structural engineering.";
  }
  if (/idea|content|creative|brain|mind/.test(lower)) {
    return position === "top"
      ? "You've got the ideas."
      : "Now build the content that moves people.";
  }
  return position === "top"
    ? "Design the feeling before you design the frame."
    : "Motion is meaning when every detail is intentional.";
};
