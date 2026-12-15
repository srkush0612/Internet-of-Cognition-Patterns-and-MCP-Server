export const PATTERN_CATEGORIES = [
  { id: "identity-discovery", label: "Identity & discovery" },
  { id: "trust-privacy-provenance", label: "Trust, privacy & provenance" },
  { id: "start-clarify", label: "Start & clarify requests" },
  { id: "context-access", label: "Add context & access" },
  { id: "shape-responses", label: "Shape responses" },
  { id: "track-control-work", label: "Track & control work" },
  { id: "understand-results", label: "Understand results" },
  { id: "plan-coordinate", label: "Plan & coordinate work" },
  { id: "review-approve", label: "Review & approve" },
  { id: "edit-explore", label: "Edit & explore" },
  { id: "remember-adapt", label: "Remember & adapt" },
] as const;

export type PatternLibraryCategory = (typeof PATTERN_CATEGORIES)[number]["id"];

/** One primary browse category for every pattern, including agentic patterns. */
export const PATTERN_CATEGORY_BY_ID: Record<string, PatternLibraryCategory> = {
  // Identity & discovery
  "nx-avatar": "identity-discovery",
  "nx-name": "identity-discovery",
  "nx-personality": "identity-discovery",
  "nx-iconography": "identity-discovery",
  "nx-color": "identity-discovery",
  "nx-example-gallery": "identity-discovery",
  "nx-templates": "identity-discovery",
  "nx-nudges": "identity-discovery",
  "capability-manifest": "identity-discovery",
  "nx-icons": "identity-discovery",

  // Trust, privacy & provenance
  "nx-disclosure": "trust-privacy-provenance",
  "nx-consent": "trust-privacy-provenance",
  "nx-caveat": "trust-privacy-provenance",
  "nx-disclaimer": "trust-privacy-provenance",
  "source-attribution": "trust-privacy-provenance",
  "disclosure-gradient": "trust-privacy-provenance",
  "nx-data-ownership": "trust-privacy-provenance",
  "nx-incognito-mode": "trust-privacy-provenance",
  "nx-watermark": "trust-privacy-provenance",

  // Start & clarify requests
  "nx-initial-cta": "start-clarify",
  "nx-open-input": "start-clarify",
  "nx-searching-filtering": "start-clarify",
  "nx-autocomplete": "start-clarify",
  "nx-proactive-suggestions": "start-clarify",
  "nx-randomize": "start-clarify",
  "nx-voice-input": "start-clarify",
  "nx-visual-input": "start-clarify",
  "nx-handwriting-input": "start-clarify",
  "nx-gesture-input": "start-clarify",
  "nx-structured-input": "start-clarify",
  "nx-suggestions": "start-clarify",
  "follow-up": "start-clarify",

  // Add context & access
  "nx-attachments": "context-access",
  "nx-connectors": "context-access",
  "nx-mcp-connectors": "context-access",
  "nx-knowledge-bases": "context-access",
  "credential-boundary": "context-access",

  // Shape responses
  "nx-prompt-enhancer": "shape-responses",
  "nx-voice-and-tone": "shape-responses",
  "nx-preset-styles": "shape-responses",
  "nx-model-selection": "shape-responses",
  "nx-parameters": "shape-responses",
  "nx-filters": "shape-responses",
  "nx-prompt-details": "shape-responses",

  // Track & control work
  "presence-boundary": "track-control-work",
  "activity-record": "track-control-work",
  "details-dashboard": "track-control-work",
  "nx-streaming": "track-control-work",
  "nx-processing-steps": "track-control-work",
  "stream-of-thought": "track-control-work",
  "nx-transcript": "track-control-work",
  "nx-footprints": "track-control-work",
  "deferred-detail": "track-control-work",
  "nx-controls": "track-control-work",
  "nx-error-empty-states": "track-control-work",

  // Understand results
  "inline-rationale": "understand-results",
  "structured-finding": "understand-results",
  "certainty-boundary": "understand-results",
  "convergence-point": "understand-results",
  "assumption-surface": "understand-results",
  "lineage-view": "understand-results",
  "nx-structured-output": "understand-results",
  "nx-variations": "understand-results",
  "nx-summary": "understand-results",
  "nx-multimodal-output": "understand-results",
  "nx-citations": "understand-results",
  "nx-confidence-indicators": "understand-results",
  "nx-references": "understand-results",

  // Plan & coordinate work
  "nx-action-plan": "plan-coordinate",
  "task-creation": "plan-coordinate",
  "task-assignment": "plan-coordinate",
  "priority-ranking": "plan-coordinate",
  "subtask-generation": "plan-coordinate",
  "nx-chained-action": "plan-coordinate",
  "workshop-card": "plan-coordinate",
  "co-editing-surface": "plan-coordinate",
  "concurrent-workspace-awareness": "plan-coordinate",
  "shared-cognitive-state": "plan-coordinate",
  "nx-shared-vision": "plan-coordinate",
  "authority-gradient": "plan-coordinate",

  // Review & approve
  "pre-action-handshake": "review-approve",
  "nx-verification": "review-approve",
  "review-as-dialogue": "review-approve",
  "memory-commitment-review": "review-approve",
  "decision-record": "review-approve",
  "nx-sample-response": "review-approve",
  "nx-cost-estimates": "review-approve",
  "nx-preview-output": "review-approve",

  // Edit & explore
  "nx-draft-mode": "edit-explore",
  "nx-inline-action": "edit-explore",
  "nx-inpainting": "edit-explore",
  "nx-visual-editing": "edit-explore",
  "nx-regenerate": "edit-explore",
  "nx-reply": "edit-explore",
  "nx-transform": "edit-explore",
  "nx-expand": "edit-explore",
  "nx-restructure": "edit-explore",
  "nx-restyle": "edit-explore",
  "nx-synthesis": "edit-explore",
  "nx-branches": "edit-explore",
  "nx-describe": "edit-explore",
  "nx-auto-fill": "edit-explore",

  // Remember & adapt
  "agent-memory": "remember-adapt",
  "nx-collecting-feedback": "remember-adapt",
  "nx-model-management": "remember-adapt",
  "nx-saved-styles": "remember-adapt",
  "nx-personalization": "remember-adapt",
  "nx-contextual-resize": "remember-adapt",
};

export function getPatternCategory(id: string): PatternLibraryCategory | undefined {
  return PATTERN_CATEGORY_BY_ID[id];
}

export function getPatternCategoryLabel(id: string): string {
  const categoryId = getPatternCategory(id);
  return PATTERN_CATEGORIES.find((category) => category.id === categoryId)?.label ?? "Category review needed";
}
