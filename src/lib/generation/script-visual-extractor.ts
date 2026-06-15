const STOP = new Set([
  "a", "an", "the", "is", "are", "it", "in", "on", "at", "to", "for", "of",
  "and", "or", "but", "with", "from", "this", "that", "your", "you", "we",
  "they", "have", "has", "be", "by", "not", "isn't", "got", "under", "over",
  "introducing", "sprawling", "premium", "luxury", "new", "now", "our", "all",
]);

export type ScriptVisualConcept = {
  subject: string;
  mood: string;
  tags: string[];
};

export const extractProperNouns = (text: string): string[] => {
  const matches = text.match(/[A-Z][a-z]+(?:\s+[A-Z@][a-z0-9]+)*/g) ?? [];
  return matches.filter((m) => m.length > 2 && !STOP.has(m.toLowerCase()));
};

export const extractScriptKeywords = (text: string): string[] => {
  const priority = text.match(
    /\b(\d+\s*bhk|\d+(?:\.\d+)?\s*acres?|\d+\s*towers?|\d+\s*floors?|₹[\d,.]+|\d+(?:\.\d+)?\s*(?:cr|crore|lakh|million|billion|sq\.?\s*ft)?|clubhouse|amenities|skyline|facade|triplex|apartment|villa|penthouse|gachibowli|kondapur|raghava|halo|brand|engineering|precision|economy|scraps|decoration|content|ideas?)\b/gi,
  );

  const general = (text.match(/[\w']+/g) ?? [])
    .filter((w) => !STOP.has(w.toLowerCase()) && w.length >= 4)
    .map((w) => w.replace(/['"]/g, ""));

  return Array.from(
    new Set([...(priority ?? []), ...general].map((w) => w.trim()).filter(Boolean)),
  );
};

const pickAlternate = (options: string[], used: string[], seed: number): string => {
  const fresh = options.filter(
    (o) => !used.some((u) => u.toLowerCase().includes(o.slice(0, 24).toLowerCase())),
  );
  const pool = fresh.length > 0 ? fresh : options;
  return pool[seed % pool.length];
};

export const deriveVisualConcept = (
  textSegment: string,
  sceneIndex: number,
  usedSubjects: string[] = [],
): ScriptVisualConcept => {
  const lower = textSegment.toLowerCase();
  const keywords = extractScriptKeywords(textSegment);
  const proper = extractProperNouns(textSegment);
  const projectName = proper.join(" ").trim();

  const bhk = textSegment.match(/(\d+)\s*bhk/i)?.[1];
  const acres = textSegment.match(/(\d+(?:\.\d+)?)\s*acres?/i)?.[1];
  const towers = textSegment.match(/(\d+)\s*towers?/i)?.[1];
  const floors = textSegment.match(/(\d+)\s*floors?/i)?.[1];
  const stat = textSegment.match(/(\d+(?:\.\d+)?)\s*(billion|million|crore|cr|lakh)?/i);

  let subject = "";
  let mood = "premium editorial motion graphic, soft studio light";

  if (
    /apartment|bhk|tower|acre|project|residential|villa|triplex|kondapur|gachibowli|raghava|halo|facade|real estate|property|homes|units/.test(
      lower,
    )
  ) {
    const nameBit = projectName ? `${projectName} ` : "";
    if (bhk && towers && acres) {
      subject = pickAlternate(
        [
          `a photorealistic miniature architectural model of ${nameBit}a ${bhk} BHK luxury residential campus with ${towers} glass towers across ${acres} acres of landscaped grounds`,
          `an isometric premium 3D cutaway of ${nameBit}${towers} modern residential towers with ${bhk} BHK units, swimming pools and green podium`,
          `a sleek scale model of ${nameBit}a high-rise residential community, ${towers} towers, ${floors ? `${floors}-floor` : "multi-level"} elevation, lush landscaping`,
        ],
        usedSubjects,
        sceneIndex,
      );
    } else if (bhk) {
      subject = `a premium furnished ${bhk} BHK apartment interior vignette with floor-to-ceiling windows and modern finishes, ${projectName || "luxury residential"}`;
    } else if (projectName) {
      subject = pickAlternate(
        [
          `a hero architectural visualization of ${projectName}, premium real estate launch visual, glass facade and landscaped arrival zone`,
          `a floating 3D property brand emblem inspired by ${projectName}, sculptural and elegant`,
        ],
        usedSubjects,
        sceneIndex,
      );
    } else {
      subject = `a modern luxury residential tower model with glass facade, podium amenities, and landscaped entry — inspired by: ${keywords.slice(0, 4).join(", ")}`;
    }
    mood = "real estate launch film, ultra clean, aspirational";
  } else if (/engineering|structural|precision|built|blueprint|construction/.test(lower)) {
    subject = pickAlternate(
      [
        `a precision structural engineering detail: ${keywords.slice(0, 3).join(", ") || "steel nodes and blueprint layers"} as a floating 3D technical model`,
        `a miniature blueprint scroll with structural beam cross-section and compass calipers representing: ${textSegment.slice(0, 80)}`,
        `a cutaway structural frame model showing precision joints and load paths for "${keywords[0] ?? "engineering"}"`,
      ],
      usedSubjects,
      sceneIndex,
    );
    mood = "technical premium, blueprint grid aesthetic";
  } else if (/economy|scraps|wealth|money|dollar|finance|billion|million|brand|revenue|jar|coin/.test(lower)) {
    if (stat) {
      subject = pickAlternate(
        [
          `a premium black briefcase opened with organized stacks of cash, symbolizing ${stat[0]} ${stat[2] ?? ""} scale — not generic, tied to business growth`,
          `a glass coin jar tipping with copper coins and one sharp foreground coin, metaphor for "${keywords.slice(0, 2).join(" ") || "economy"}"`,
        ],
        usedSubjects,
        sceneIndex,
      );
    } else {
      subject = `a finance metaphor object for "${keywords[0] ?? textSegment.slice(0, 40)}": premium briefcase, currency stack, or ledger sphere — unique to this line`;
    }
    mood = "finance editorial, high contrast, cinematic";
  } else if (/luxury|decoration|elegant|premium|diamond|marble|column|capital/.test(lower)) {
    subject = pickAlternate(
      [
        `a brilliant-cut diamond floating above a weathered classical marble column capital — visual for "${keywords[0] ?? "luxury"}" not generic stock`,
        `a sculptural marble fragment with gold inlay representing refined luxury from: ${textSegment.slice(0, 70)}`,
      ],
      usedSubjects,
      sceneIndex,
    );
    mood = "luxury fashion film, purple accent, minimal white space";
  } else if (/idea|content|creative|brain|mind|lightbulb|visual|memory/.test(lower)) {
    subject = pickAlternate(
      [
        `a chrome lightbulb with soft frosted glass beside bold creative sparks — illustrating "${keywords.slice(0, 2).join(" and ") || "ideas and content"}"`,
        `a realistic brain model with layered italic typography space — concept: ${textSegment.slice(0, 70)}`,
        `a floating creative toolkit: notebook, lens, and spark orb for "${keywords[0] ?? "content"}"`,
      ],
      usedSubjects,
      sceneIndex,
    );
    mood = "creative SaaS launch, red highlight energy";
  } else if (/strategy|chess|plan|tactics|fight|versus|vs/.test(lower)) {
    subject = `a burgundy chess king piece on a minimal board fragment, metaphor for "${keywords.slice(0, 2).join(" ") || textSegment.slice(0, 50)}"`;
    mood = "editorial strategy, split serif layout";
  } else {
    const anchor = keywords.slice(0, 3).join(", ") || textSegment.slice(0, 60);
    subject = pickAlternate(
      [
        `a bespoke 3D hero object uniquely illustrating the script line: "${textSegment.slice(0, 100)}" — focus on ${anchor}`,
        `an abstract premium sculptural form inspired by ${anchor}, not a generic hourglass or pillar`,
      ],
      usedSubjects,
      sceneIndex + textSegment.length,
    );
    mood = "minimal motion graphic, editorial";
  }

  return {
    subject,
    mood,
    tags: keywords.slice(0, 5),
  };
};

export const buildPromptFromConcept = (
  concept: ScriptVisualConcept,
  role: "hero" | "accent" = "hero",
): string => {
  const prefix =
    role === "hero"
      ? "Premium minimalist 3D product render of"
      : "Small supporting motion-graphic cutout of";

  return [
    `${prefix} ${concept.subject}.`,
    `Mood: ${concept.mood}.`,
    `Scene keywords: ${concept.tags.join(", ") || "editorial"}.`,
    "Isolated hero object centered on pure white background (#FFFFFF), subject only.",
    "Professional product photography lighting, realistic materials, soft shadow under object.",
    "High-end SaaS motion graphics aesthetic, vertical 9:16 composition.",
    "No text, no logos, no watermark, no UI, no people faces, no scenery, no colored backdrop.",
    "Photorealistic, sharp detail.",
  ].join(" ");
};

export const deriveAccentConcept = (
  textSegment: string,
  hero: ScriptVisualConcept,
  sceneIndex: number,
): ScriptVisualConcept | null => {
  const lower = textSegment.toLowerCase();
  const keywords = extractScriptKeywords(textSegment);

  if (/floor|layout|plan|amenit|clubhouse|pool|landscape|garden|parking/.test(lower)) {
    return {
      subject: `a miniature amenity vignette (${keywords.find((k) => /club|pool|garden|park/i.test(k)) ?? "landscaped podium"}) supporting ${hero.tags[0] ?? "the project"}`,
      mood: hero.mood,
      tags: keywords.slice(0, 3),
    };
  }

  if (/money|billion|million|dollar|finance|economy|cash|revenue/.test(lower)) {
    return {
      subject: "individual US dollar bills floating with motion blur, finance accent layer",
      mood: "kinetic finance overlay",
      tags: ["currency", "motion blur"],
    };
  }

  if (/tower|facade|skyline|aerial|campus|acre/.test(lower)) {
    return {
      subject: `aerial miniature view accent of ${hero.tags.slice(0, 2).join(" ") || "residential campus"} with soft depth blur`,
      mood: hero.mood,
      tags: hero.tags,
    };
  }

  if (sceneIndex % 2 === 1 && hero.tags.length > 1) {
    return {
      subject: `a smaller alternate angle detail of ${hero.tags[1]} related to the same scene concept`,
      mood: hero.mood,
      tags: [hero.tags[1] ?? "accent"],
    };
  }

  return null;
};

export const deriveCardVisualConcepts = (
  textSegment: string,
  sceneIndex: number,
  count: number,
  usedSubjects: string[] = [],
): ScriptVisualConcept[] => {
  const hero = deriveVisualConcept(textSegment, sceneIndex, usedSubjects);
  const keywords = extractScriptKeywords(textSegment);
  const lower = textSegment.toLowerCase();
  const concepts: ScriptVisualConcept[] = [hero];

  if (count <= 1) return concepts;

  const accent = deriveAccentConcept(textSegment, hero, sceneIndex);
  concepts.push(
    accent ?? {
      subject: pickAlternate(
        [
          `a complementary premium 3D vignette of ${keywords[1] ?? keywords[0] ?? "the scene theme"}, alternate camera angle`,
          `a refined detail shot illustrating ${keywords.slice(0, 2).join(" and ") || textSegment.slice(0, 50)}`,
        ],
        usedSubjects,
        sceneIndex + 1,
      ),
      mood: hero.mood,
      tags: keywords.slice(1, 4),
    },
  );

  if (count <= 2) return concepts.slice(0, count);

  if (/tower|bhk|property|residential|facade|campus|acre|villa|triplex/.test(lower)) {
    concepts.push({
      subject: pickAlternate(
        [
          `miniature landscaped arrival zone with ${keywords.find((k) => /pool|club|garden|amenit/i.test(k)) ?? "premium podium landscaping"} for ${hero.tags[0] ?? keywords[0] ?? "the project"}`,
          `aerial miniature campus view showing ${keywords.find((k) => /tower|acre|bhk/i.test(k)) ?? "residential scale"} with soft depth`,
          `a glass facade close-up with reflection and entry canopy for ${keywords[0] ?? "luxury residential"}`,
        ],
        usedSubjects,
        sceneIndex + 2,
      ),
      mood: hero.mood,
      tags: keywords.slice(0, 3),
    });
  } else if (/money|finance|economy|cash|brand|billion|million/.test(lower)) {
    concepts.push({
      subject: pickAlternate(
        [
          `premium finance accent: floating currency layers or ledger sphere tied to ${keywords[0] ?? "growth"}`,
          `a sleek executive desk vignette with ${keywords[1] ?? "financial"} metaphor objects`,
        ],
        usedSubjects,
        sceneIndex + 2,
      ),
      mood: hero.mood,
      tags: keywords.slice(0, 3),
    });
  } else {
    concepts.push({
      subject: pickAlternate(
        [
          `supporting premium cutout illustrating ${keywords[2] ?? keywords[0] ?? textSegment.slice(0, 45)}`,
          `a smaller sculptural accent object inspired by ${keywords.slice(0, 2).join(", ") || "the script line"}`,
        ],
        usedSubjects,
        sceneIndex + textSegment.length,
      ),
      mood: hero.mood,
      tags: keywords.slice(2, 5),
    });
  }

  while (concepts.length < count) {
    concepts.push({
      subject: `unique alternate angle ${concepts.length + 1} for "${textSegment.slice(0, 60)}" — ${keywords[concepts.length % keywords.length] ?? "editorial"}`,
      mood: hero.mood,
      tags: keywords.slice(0, 3),
    });
  }

  return concepts.slice(0, count);
};
