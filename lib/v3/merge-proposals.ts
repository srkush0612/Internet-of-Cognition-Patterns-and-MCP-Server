/** Pending consolidations; source entries stay available until the merge is complete. */
export const PATTERN_MERGE_PROPOSALS: Record<string, { id: string; name: string }> = {
  "nx-draft-mode": { id: "co-editing-surface", name: "Co-Editing Surface" },
  "nx-footprints": { id: "activity-record", name: "Activity Record" },
  "nx-controls": { id: "authority-gradient", name: "Authority Gradient" },
  "nx-cost-estimates": { id: "pre-action-handshake", name: "Pre-Action Handshake" },
  "nx-auto-fill": { id: "nx-autocomplete", name: "Autocomplete" },
  "nx-regenerate": { id: "nx-variations", name: "Variations" },
  "nx-verification": { id: "pre-action-handshake", name: "Pre-Action Handshake" },
  "nx-personalization": { id: "agent-memory", name: "Memory" },
  "nx-collecting-feedback": { id: "review-as-dialogue", name: "Review as Dialogue" },
  "nx-citations": { id: "source-attribution", name: "Source Attribution" },
  "nx-references": { id: "source-attribution", name: "Source Attribution" },
  "nx-confidence-indicators": { id: "structured-finding", name: "Structured Finding" },
  "nx-templates": { id: "nx-structured-input", name: "Structured Input" },
};
