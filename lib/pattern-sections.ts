export const PATTERN_SECTIONS = [
  { id: "preview", label: "Live preview" },
  { id: "about", label: "Description" },
  { id: "evidence", label: "Evidence" },
  { id: "related", label: "Related patterns" },
] as const;

export type PatternSectionId = (typeof PATTERN_SECTIONS)[number]["id"];

export const SCROLL_OFFSET_PX = 120;
