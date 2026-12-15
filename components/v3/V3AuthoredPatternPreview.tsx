"use client";

import { Suspense } from "react";
import { ChannelPreview } from "@/components/v2/ChannelPreview";
import { TargetedRevisionPreview } from "@/components/v3/TargetedRevisionPreview";
import { BranchExplorationPreview } from "@/components/v3/BranchExplorationPreview";
import { SearchCriteriaPreview } from "@/components/v3/SearchCriteriaPreview";
import { AutocompletePreview } from "@/components/v3/AutocompletePreview";
import { PromptEnhancerPreview } from "@/components/v3/PromptEnhancerPreview";
import { PreviewOutputPreview } from "@/components/v3/PreviewOutputPreview";
import { VariationsPreview } from "@/components/v3/VariationsPreview";
import { ContentTransformationPreview } from "@/components/v3/ContentTransformationPreview";
import type { Pattern } from "@/lib/v2/types";

/** Render the authored preview with the HAX surface tokens. */
export function V3AuthoredPatternPreview({ pattern }: { pattern: Pattern }) {
  return (
    <div className="v3-authored-preview">
      <Suspense fallback={<div className="v3-authored-preview__fallback" aria-busy="true">Loading preview…</div>}>
        {pattern.id === "nx-transform" ? <ContentTransformationPreview /> : pattern.id === "nx-variations" ? <VariationsPreview /> : pattern.id === "nx-preview-output" ? <PreviewOutputPreview /> : pattern.id === "nx-inpainting" ? <TargetedRevisionPreview /> : pattern.id === "nx-branches" ? <BranchExplorationPreview /> : pattern.id === "nx-searching-filtering" ? <SearchCriteriaPreview /> : pattern.id === "nx-autocomplete" ? <AutocompletePreview /> : pattern.id === "nx-prompt-enhancer" ? <PromptEnhancerPreview /> : <ChannelPreview pattern={pattern} showChannelLabel />}
      </Suspense>
    </div>
  );
}
