"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { SourcePattern } from "@/lib/v3/source-patterns";
import { getSourcePatternForV3Id, getV3IdForSourcePattern } from "@/lib/v3/source-patterns";
import { PatternSectionNav } from "@/components/v2/PatternSectionNav";
import { V3SourcePatternPreview } from "./V3SourcePatternPreview";
import { V3SourceCode } from "./V3SourceCode";
import { PATTERN_MERGE_PROPOSALS } from "@/lib/v3/merge-proposals";
import { PATTERN_REMOVAL_PROPOSALS } from "@/lib/v3/removal-proposals";
import { ChainedActionPreview } from "./ChainedActionPreview";
import { SuggestionsPreview } from "./SuggestionsPreview";
import { StructuredInputPreview } from "./StructuredInputPreview";
import { LEVEL_LABEL, LEVEL_ORDER } from "@/lib/v2/levels";
import { Check } from "lucide-react";
import { SPEC_SLOT_LABEL, SPEC_SLOT_MEANING, SPEC_SLOT_ORDER, SPEC_SLOT_VAR } from "@/lib/v2/spec";
import { getSourcePatternMapping } from "@/lib/v3/source-pattern-mappings";
import { PrinciplesCallout } from "./V3PatternDetail";

const SURFACE_LABEL: Record<string, string> = {
  chat: "Chat",
  code: "Code editor",
  creative: "Canvas",
  email: "Email",
  rightrail: "Side panel",
  video: "Video editor",
};

export function V3SourcePatternDetail({ pattern }: { pattern: SourcePattern }) {
  const v3Id = getV3IdForSourcePattern(pattern.id);
  const mergeTarget = v3Id ? PATTERN_MERGE_PROPOSALS[v3Id] : undefined;
  const removalReason = v3Id ? PATTERN_REMOVAL_PROPOSALS[v3Id] : undefined;
  return (
    <main className="v3-source-detail">
      <header className="v3-source-detail__hero">
        <div className="v3-container">
          <nav className="v3-source-detail__crumb" aria-label="Breadcrumb">
            <Link href="/v3/patterns">Pattern library</Link>
            <span aria-hidden="true">/</span>
            <span>{pattern.name}</span>
          </nav>
          <p className="v3-eyebrow">Interaction pattern</p>
          <h1 className="v3-pattern-page-title">{pattern.name}</h1>
          <p className="v3-source-detail__summary">{pattern.oneline}</p>
        </div>
      </header>

      <div className="v3-container v3-source-detail__body">
        {mergeTarget && (
          <aside className="v3-pattern-review" aria-label="Merge status">
            <strong className="v3-pattern-card__badge v3-pattern-card__badge--merge">To merge</strong>
            <span>{pattern.id === "personalization" ? "Consolidate learned preferences into " : pattern.id === "feedback" ? "Consolidate feedback that revises an output into " : "Consolidate action confirmation into "}<Link href={`/v3/patterns/${mergeTarget.id}`}>{mergeTarget.name}</Link>.</span>
          </aside>
        )}
        {removalReason && (
          <aside className="v3-pattern-review" aria-label="Removal status">
            <strong className="v3-pattern-card__badge v3-pattern-card__badge--merge">To remove</strong>
            <span>{removalReason}</span>
          </aside>
        )}
        <V3SourcePatternSections pattern={pattern} />
      </div>
    </main>
  );
}

export function V3SourcePatternSections({ pattern }: { pattern: SourcePattern }) {
  const templates = [...new Set(pattern.placements.map((placement) => placement.template))];
  const appearanceTemplates = templates.includes("chat")
    ? ["chat", ...templates.filter((template) => template !== "chat")]
    : templates;
  const firstTemplate = appearanceTemplates[0] ?? "";
  const [activeTemplate, setActiveTemplate] = useState(firstTemplate);
  useEffect(() => setActiveTemplate(firstTemplate), [pattern.id, firstTemplate]);
  const related = pattern.related.flatMap((sourceId) => {
    const v3Id = getV3IdForSourcePattern(sourceId);
    const source = v3Id ? getSourcePatternForV3Id(v3Id) : undefined;
    return v3Id && source && v3Id !== getV3IdForSourcePattern(pattern.id) ? [{ id: v3Id, name: source.name }] : [];
  });
  const v3PatternId = getV3IdForSourcePattern(pattern.id);
  const structure = v3PatternId ? getSourcePatternMapping(v3PatternId) : undefined;
  const reviewFlags = [
    !pattern.why ? "Outcome description needs review" : null,
    !pattern.when || !pattern.how ? "Interaction guidance needs review" : null,
    !structure?.dimensions ? "Participant-dimension mapping needs review" : null,
    !structure?.spec ? "Six-slot behavior spec needs review" : null,
    !structure?.principles ? "Guiding-principle mapping needs review" : null,
    !pattern.code ? "Implementation example is not mapped" : null,
    ["consent", "data-ownership", "incognito", "watermark"].includes(pattern.id)
      ? "Privacy or provenance claims need product-policy review"
      : null,
    pattern.placements.length === 0 ? "In-context preview is not available" : null,
    related.length === 0 ? "Related-pattern links are not mapped" : null,
  ].filter((flag): flag is string => Boolean(flag));

  return (
    <>
        <PatternSectionNav items={[
          { id: "source-preview", label: "How it looks" },
          { id: "source-description", label: "What it solves" },
          { id: "source-interaction", label: "How the interaction works" },
          { id: "source-who", label: "Who is involved" },
          { id: "source-spec", label: "Behavior spec" },
          { id: "source-principles", label: "Guiding principles" },
          { id: "source-related", label: "Related patterns" },
        ]} />
        <section id="source-preview" className="v3-source-detail__section" aria-labelledby="source-live-title">
          <h2 className="v3-pattern-section-title" id="source-live-title">How it looks</h2>
          <div className="v2-preview-channel-group">
            <span>Appears in</span>
            <div className="v2-preview-tabs" role="tablist" aria-label="Appears in">
              {appearanceTemplates.length ? appearanceTemplates.map((template) => (
                <button
                  key={template}
                  type="button"
                  role="tab"
                  className="v2-preview-tab"
                  aria-selected={activeTemplate === template}
                  onClick={() => setActiveTemplate(template)}
                >
                  {SURFACE_LABEL[template] ?? "Product surface"}
                </button>
              )) : (
                <button type="button" role="tab" className="v2-preview-tab" aria-selected="true" disabled>
                  Not mapped yet
                </button>
              )}
            </div>
          </div>
          <div className="v3-pattern-detail__preview-main">
            {pattern.id === "structured-input" ? (
              <StructuredInputPreview />
            ) : pattern.id === "suggestions" ? (
              <SuggestionsPreview />
            ) : pattern.id === "chained-action" ? (
              <ChainedActionPreview />
            ) : pattern.placements.length === 0 ? (
              <V3SourcePatternPreview sourceId={pattern.id} name={pattern.name} view="live" />
            ) : (
              <V3SourcePatternPreview sourceId={pattern.id} name={pattern.name} view="context" template={activeTemplate} />
            )}
          </div>
          <details className="v3-source-detail__implementation">
            <summary>Implementation example</summary>
            {pattern.code ? (
              <>
                <p className="v3-source-detail__copy">An optional starting point to adapt to your product.</p>
                <V3SourceCode code={pattern.code} />
              </>
            ) : <p className="v3-source-detail__copy">An implementation example is not mapped yet.</p>}
          </details>
        </section>

        <section id="source-description" className="v3-source-detail__section" aria-labelledby="source-description-title">
          <h2 className="v3-pattern-section-title" id="source-description-title">What it solves</h2>
          {pattern.why ? <p className="v3-source-detail__lede">{pattern.why}</p> : <p className="v3-source-detail__copy">Outcome description needs review.</p>}
        </section>

        <section id="source-interaction" className="v3-source-detail__section" aria-labelledby="source-interaction-title">
          <h2 className="v3-pattern-section-title" id="source-interaction-title">How the interaction works</h2>
          {structure?.interactionSteps ? (
            <ol className="v2-pattern-interaction__steps v3-pattern-detail__steps">
              {structure.interactionSteps.map((step, index) => (
                <li key={step.title}>
                  <span className="v2-pattern-interaction__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          ) : (
            <dl className="v3-source-detail__questions">
              {pattern.when && <div><dt>When it happens</dt><dd>{pattern.when}</dd></div>}
              {pattern.how && <div><dt>What happens</dt><dd>{pattern.how}</dd></div>}
            </dl>
          )}
        </section>

        <section id="source-who" className="v3-source-detail__section" aria-labelledby="source-who-title">
          <h2 className="v3-pattern-section-title" id="source-who-title">Who is involved</h2>
          <ul className="v2-pattern-levels__grid v3-pattern-dimension-table">
            {LEVEL_ORDER.map((level) => {
              const note = structure?.dimensions[level];
              const isPrimary = structure?.primary === level;
              return <li key={level} className="v3-dimension-table__row" data-active={note ? "true" : "false"} data-primary={isPrimary ? "true" : "false"} data-applies={note ? "true" : "false"}>
                <span className="v2-pattern-levels__check" aria-hidden="true">{note ? <Check size={16} strokeWidth={2.5} /> : null}</span>
                <div>
                  <h3>{LEVEL_LABEL[level]}{isPrimary ? <span> · primary setting</span> : null}</h3>
                  {note ? <span className="sr-only">Applies. </span> : null}
                  <p>{note ?? (structure ? "Does not apply here." : "Participant mapping needs review.")}</p>
                </div>
              </li>;
            })}
          </ul>
        </section>

        <section id="source-spec" className="v3-source-detail__section" aria-labelledby="source-spec-title">
          <h2 className="v3-pattern-section-title" id="source-spec-title">Behavior spec</h2>
          {structure ? (
            <div className="v2 v2-pattern-spec v3-authored-pattern-spec">
              <p className="v2-spec">{structure.spec}</p>
              <details className="v2-pattern-spec__details">
                <summary>See triggers, actions, and spec parts</summary>
                <ul className="v2-pattern-slot-legend" aria-label="Behavior spec parts">
                  {SPEC_SLOT_ORDER.map((slot) => (
                    <li key={slot} style={{ borderColor: `var(${SPEC_SLOT_VAR[slot]})` }}>
                      <strong style={{ color: `var(${SPEC_SLOT_VAR[slot]})` }}>{SPEC_SLOT_LABEL[slot]}</strong>
                      <span>{SPEC_SLOT_MEANING[slot]}</span>
                    </li>
                  ))}
                </ul>
                <div className="v2-pattern-facts">
                  <div className="v2-pattern-fact"><h3>When it happens</h3><div><p>{pattern.when}</p></div></div>
                  <div className="v2-pattern-fact"><h3>What the agent does</h3><div><p>{structure.agentAction}</p></div></div>
                  <div className="v2-pattern-fact"><h3>What the receiver can do</h3><div><p>{structure.receiverAction}</p></div></div>
                </div>
              </details>
            </div>
          ) : <p className="v3-source-detail__copy">The six-slot behavior spec has not been authored for this source pattern yet.</p>}
        </section>

        <section id="source-principles" className="v3-source-detail__section" aria-labelledby="source-principles-title">
          <h2 className="v3-pattern-section-title" id="source-principles-title">Guiding principles</h2>
          {structure?.principles ? <PrinciplesCallout principles={structure.principles} /> : <div className="v3-pattern-principles">
            <div className="v3-pattern-principles__row">
              <span className="v3-pattern-principles__relation">Status</span>
              <div>
                <strong>Not mapped yet</strong>
                <p>Guiding-principle mappings need review for this source pattern.</p>
              </div>
            </div>
          </div>}
        </section>

        <section id="source-related" className="v3-source-detail__section" aria-labelledby="source-related-title">
          <h2 className="v3-pattern-section-title" id="source-related-title">Related patterns</h2>
          {related.length > 0 ? <div className="v3-pattern-related">
            {related.map(({ id, name }) => {
              const source = getSourcePatternForV3Id(id);
              return <Link href={`/v3/patterns/${id}`} key={id}>{name}<span aria-hidden="true"> ↗</span>{source?.oneline && <small>{source.oneline}</small>}</Link>;
            })}
          </div> : <p className="v3-source-detail__copy">No related patterns are mapped yet.</p>}
          {reviewFlags.length > 0 && <aside className="v3-pattern-review"><strong>Review needed</strong><ul>{reviewFlags.map((flag) => <li key={flag}>{flag}</li>)}</ul></aside>}
        </section>

    </>
  );
}
