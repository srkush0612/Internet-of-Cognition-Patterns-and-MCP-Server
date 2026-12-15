import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { V3Header } from "@/components/v3/V3Header";
import { V3Footer } from "@/components/v3/V3Footer";
import { PrinciplesCallout, V3PatternDetail } from "@/components/v3/V3PatternDetail";
import { V3SourcePatternDetail } from "@/components/v3/V3SourcePatternDetail";
import { PatternPageContent, V2PatternContent } from "@/components/v2/V2PatternContent";
import { BatchCalibrationPreview } from "@/components/v3/BatchCalibrationPreview";
import { ExploreInDepthPreview } from "@/components/v3/ExploreInDepthPreview";
import { ModelManagementPreview } from "@/components/v3/ModelManagementPreview";
import { GroupCoordinationPreview } from "@/components/v2/GroupCoordinationPreview";
import { StreamOfThoughtPreview } from "@/components/v3/StreamOfThoughtPreview";
import { TaskCreationPreview } from "@/components/v3/TaskCreationPreview";
import { TaskAssignmentPreview } from "@/components/v3/TaskAssignmentPreview";
import { PriorityRankingPreview } from "@/components/v3/PriorityRankingPreview";
import { SubtaskGenerationPreview } from "@/components/v3/SubtaskGenerationPreview";
import { ClarificationPreview } from "@/components/v3/ClarificationPreview";
import { MemoryPreview } from "@/components/v3/MemoryPreview";
import { DataUseConsentPreview } from "@/components/v3/DataUseConsentPreview";
import { getV2Pattern } from "@/lib/v2/catalog";
import { getV3Patterns } from "@/lib/v3/catalog";
import { getSourcePatternForV3Id, getV3IdForSourcePattern } from "@/lib/v3/source-patterns";
import {
  getV3PatternDetail,
  getV3PatternPrinciples,
} from "@/lib/v3/pattern-detail";
import "@/app/v2.css";
import "./authored-pattern.css";
import "./source-pattern.css";
import "./chained-action.css";
import "./suggestions.css";
import "./structured-input.css";
import "./targeted-revision.css";
import "./preview-refinements.css";
import "./branch-exploration.css";
import "./search-criteria.css";
import "./autocomplete.css";
import "./prompt-enhancer.css";
import "./preview-output.css";
import "./variations.css";
import "./explore-in-depth.css";
import "./batch-calibration.css";
import "./content-transformation.css";
import "./model-management.css";
import "./group-coordination.css";
import "./stream-of-thought.css";
import "./task-creation.css";
import "./task-assignment.css";
import "./priority-ranking.css";
import "./subtask-generation.css";
import "./clarification.css";
import "./memory-preview.css";
import "./data-use-consent.css";

type Params = { id: string };

export function generateStaticParams(): Params[] {
  return getV3Patterns().map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { id } = await params;
  const detail = getV3PatternDetail(id);
  const card = getV3Patterns().find((pattern) => pattern.id === id);
  const source = getSourcePatternForV3Id(id);
  if (!detail && !card) return { title: "Pattern | HAX" };
  return {
    title: `${detail?.name ?? source?.name ?? card?.name} | HAX`,
    description: detail?.summary ?? source?.oneline ?? card?.summary,
  };
}

export default async function V3PatternDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { id } = await params;
  const detail = getV3PatternDetail(id);
  const card = getV3Patterns().find((pattern) => pattern.id === id);
  if (!card) notFound();

  if (!detail) {
    const source = getSourcePatternForV3Id(id);
    if (!source) notFound();
    return (
      <div className="v3">
        <V3Header />
        <V3SourcePatternDetail pattern={source} />
        <V3Footer />
      </div>
    );
  }

  const verifiedPattern = getV2Pattern(id);
  if (verifiedPattern) {
    return (
      <div className="v3">
        <V3Header />
        <div className="v2 v3-v2-detail">
          <noscript>
            <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
          </noscript>
          {id === "workshop-card" ? <PatternPageContent pattern={verifiedPattern} catalogHref="/v3/patterns" preview={<GroupCoordinationPreview />} modeDescription="The agent gathers responses, reconciles constraints, and proposes a plan for the organizer to confirm." interactionNavLabel="How the interaction works" previewFirst /> : <V2PatternContent
            id={id}
            catalogHref="/v3/patterns"
            interactionNavLabel="How the interaction works"
            previewFirst
          />}
        </div>
        <V3Footer />
      </div>
    );
  }

  const principles = getV3PatternPrinciples(id);
  const source = getSourcePatternForV3Id(id);
  const relatedPatterns = (source?.related ?? []).flatMap((sourceId) => {
    const relatedId = getV3IdForSourcePattern(sourceId);
    const relatedCard = relatedId ? getV3Patterns().find((item) => item.id === relatedId) : undefined;
    return relatedId && relatedCard ? [{ id: relatedId, name: relatedCard.name, summary: relatedCard.summary }] : [];
  });

  const sharedPreview = id === "nx-sample-response"
    ? { content: <BatchCalibrationPreview />, mode: "The agent proposes how to handle a sample and shows which instructions will apply to the remaining items." }
    : id === "nx-expand"
      ? { content: <ExploreInDepthPreview />, mode: "The agent gives a deeper explanation and identifies what it checked or what was already available." }
      : id === "nx-model-management"
        ? { content: <ModelManagementPreview />, mode: "The agent recommends a model and reasoning depth for the prompt; the person can change either before sending." }
      : id === "stream-of-thought"
        ? { content: <StreamOfThoughtPreview />, mode: "The agent signals its current work and explains meaningful changes while the person can pause or redirect it." }
      : id === "task-creation"
        ? { content: <TaskCreationPreview />, mode: "The agent proposes a task using available context and leaves an uncertain owner for the person to choose." }
      : id === "task-assignment"
        ? { content: <TaskAssignmentPreview />, mode: "The agent delegates a task with context to a capable peer, retaining ownership until the peer accepts." }
      : id === "priority-ranking"
        ? { content: <PriorityRankingPreview />, mode: "The agent proposes an order and explains the factors behind it; the person can change the queue." }
      : id === "subtask-generation"
        ? { content: <SubtaskGenerationPreview />, mode: "The agent proposes a breakdown with dependencies for the person to review before creating trackable subtasks." }
      : id === "follow-up"
        ? { content: <ClarificationPreview />, mode: "The agent requests the missing fact and waits; if it is essential, skipping leaves the work paused." }
      : id === "agent-memory"
        ? { content: <MemoryPreview />, mode: "The agent proposes a memory, signals its saved state, and uses the preference in later relevant work." }
      : id === "nx-consent"
        ? { content: <DataUseConsentPreview />, mode: "The agent requests permission for a specific data use and waits for the person’s choice before proceeding." }
      : null;

  if (sharedPreview) {
    return (
      <div className="v3">
        <V3Header />
        <div className="v2 v3-v2-detail">
          <PatternPageContent
            pattern={detail}
            catalogHref="/v3/patterns"
            preview={sharedPreview.content}
            modeDescription={sharedPreview.mode}
            principles={principles}
            previewFirst
            interactionNavLabel="How the interaction works"
            relatedContent={relatedPatterns.length ? (
                  <div className="v3-pattern-related">
                    {relatedPatterns.map((related) => (
                      <Link key={related.id} href={`/v3/patterns/${related.id}`}>
                        {related.name}<span aria-hidden="true"> ↗</span><small>{related.summary}</small>
                      </Link>
                    ))}
                  </div>
                ) : undefined}
          />
        </div>
        <V3Footer />
      </div>
    );
  }

  return (
    <div className="v3">
      <V3Header />
      <main>
        <V3PatternDetail
          pattern={detail}
          principles={principles}
          relatedPatterns={relatedPatterns}
        />
      </main>
      <V3Footer />
    </div>
  );
}
