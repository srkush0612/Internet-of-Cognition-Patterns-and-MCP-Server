import "server-only";

import type { ComponentDefinition, ComponentMetadata } from "@/lib/pattern-registry-core";
import { getV2Pattern } from "@/lib/v2/catalog";
import { getV3FrontendPatterns } from "@/lib/v3/frontend-catalog";
import { NEW_AGENTIC_DETAILS } from "@/lib/v3/new-agentic-details";
import { getSourcePattern, getSourcePatternForV3Id } from "@/lib/v3/source-patterns";
import { WORKBOOK_DISPOSITIONS } from "@/lib/v3/workbook-dispositions";

type GuidanceSection = ComponentDefinition["ui"]["text"]["sections"][number];

function makeGuidance(
  metadata: ComponentMetadata,
  fields: Array<[string, string | undefined]>,
): ComponentDefinition {
  const sections: GuidanceSection[] = [];
  for (const [title, content] of fields) {
    if (content) sections.push({ title, content, type: "field" });
  }
  return {
    metadata,
    behavior: { stateSchema: {}, handlers: [] },
    ui: { text: { sections } },
  };
}

const retained = new Map(getV3FrontendPatterns().map((pattern) => [pattern.id, pattern]));
const records = new Map<string, ComponentDefinition>();
const sourceAliases = new Map<string, string>();

// Keep workbook names searchable after a retained pattern is renamed.
const WORKBOOK_NAMES: Readonly<Record<string, string>> = {
  "workshop-card": "Workshop Card",
  "follow-up": "Follow Up",
  "nx-consent": "Consent",
  "nx-inpainting": "Inpainting",
  "nx-branches": "Branches",
  "nx-searching-filtering": "Searching & Filtering",
  "nx-expand": "Expand",
  "nx-sample-response": "Sample Response",
};

for (const pattern of retained.values()) {
  const authored = getV2Pattern(pattern.id) ?? NEW_AGENTIC_DETAILS.find(({ id }) => id === pattern.id);
  const reference = getSourcePatternForV3Id(pattern.id);
  const triggers = new Set([pattern.name]);
  const workbookName = WORKBOOK_NAMES[pattern.id];
  if (workbookName) triggers.add(workbookName);

  records.set(pattern.id, makeGuidance({
    name: pattern.name,
    slug: pattern.id,
    version: "1.0.0",
    triggers: [...triggers],
    description: pattern.summary,
    category: pattern.nucleuxCluster,
    disposition: "keep",
  }, [
    ["What it solves", authored?.whatItSolves ?? reference?.what ?? pattern.summary],
    ["Behavior spec", authored?.spec],
    ["Interaction", authored?.interactionModel ?? reference?.how],
  ]));
}

for (const entry of WORKBOOK_DISPOSITIONS) {
  const source = getSourcePattern(entry.sourceId);
  if (!source) throw new Error(`Missing reference entry for ${entry.slug}`);
  const target = entry.mergeTarget ? retained.get(entry.mergeTarget) : undefined;
  if (entry.mergeTarget && !target) {
    throw new Error(`Missing retained merge target for ${entry.slug}`);
  }

  records.set(entry.slug, makeGuidance({
    name: entry.name,
    slug: entry.slug,
    version: "1.0.0",
    triggers: [entry.name, source.name, entry.slug.replace(/^nx-/, "").replace(/-/g, " ")],
    description: source.oneline,
    category: source.cluster,
    disposition: entry.disposition,
    ...(target && { mergeTarget: { slug: target.id, name: target.name } }),
  }, [
    ["What it describes", source.what],
    ["Why it matters", source.why],
    ["When to use it", source.when],
    ["Implementation guidance", source.how],
  ]));
  sourceAliases.set(source.id, entry.slug);
  sourceAliases.set(entry.slug.replace(/^nx-/, ""), entry.slug);
}

export const mcpKnowledgeRecords: ReadonlyMap<string, ComponentDefinition> = records;

export function fetchKnowledgeRecord(slug: string): ComponentDefinition | undefined {
  return records.get(slug) ?? records.get(sourceAliases.get(slug) ?? "");
}
