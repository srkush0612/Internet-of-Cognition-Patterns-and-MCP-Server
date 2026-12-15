import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { ChannelPreview } from "@/components/v2/ChannelPreview";
import { PatternSectionNav } from "@/components/v2/PatternSectionNav";
import { AuthoredSpec } from "@/components/v2/primitives";
import { getV2Pattern } from "@/lib/v2/catalog";
import type { Pattern } from "@/lib/v2/types";
import { CHANNEL_LABEL, LEVEL_LABEL, LEVEL_ORDER } from "@/lib/v2/levels";
import { MODE_LABEL, getMode } from "@/lib/v2/modes";
import { SPEC_SLOT_LABEL, SPEC_SLOT_MEANING, SPEC_SLOT_ORDER, SPEC_SLOT_VAR } from "@/lib/v2/spec";
import { getHaxPrinciple, getPatternPrinciples, type PatternPrinciples } from "@/lib/v2/principles";
import { patterns as allPatterns } from "@/lib/v2/catalog";

function FactRow({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="v2-pattern-fact">
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}

/** Resolves a pattern from the V2 catalog for existing routes. */
export function V2PatternContent({ id, catalogHref, interactionNavLabel, previewFirst }: { id: string; catalogHref?: string; interactionNavLabel?: string; previewFirst?: boolean }) {
  const pattern = getV2Pattern(id);
  if (!pattern) notFound();
  return <PatternPageContent pattern={pattern} catalogHref={catalogHref} interactionNavLabel={interactionNavLabel} previewFirst={previewFirst} />;
}

/** Shared layout for authored pattern pages. */
export function PatternPageContent({
  pattern,
  catalogHref = "/v2/patterns",
  preview,
  modeDescription,
  principles,
  previewFirst = false,
  relatedContent,
  interactionNavLabel = "Interaction",
  extraSections = [],
}: {
  pattern: Pattern;
  catalogHref?: string;
  preview?: React.ReactNode;
  modeDescription?: string;
  principles?: PatternPrinciples;
  previewFirst?: boolean;
  relatedContent?: React.ReactNode;
  interactionNavLabel?: string;
  extraSections?: { id: string; title: string; content: React.ReactNode }[];
}) {
  const mode = getMode(pattern.mode.primary);
  const responses = pattern.responses ?? mode.responses;
  const patternPrinciples = principles ?? getPatternPrinciples(pattern.id);
  const principleConnections = [patternPrinciples.primary, patternPrinciples.secondary]
    .filter((connection): connection is NonNullable<typeof connection> => Boolean(connection))
    .map((connection) => ({ ...connection, principle: getHaxPrinciple(connection.id) }));
  const relatedPatterns = allPatterns.flatMap((candidate) => {
    if (candidate.id === pattern.id) return [];
    const outgoing = pattern.composes_with.includes(candidate.id)
      ? "Composes with"
      : pattern.conflicts_with.includes(candidate.id)
        ? "Conflicts with"
        : null;
    const incoming = candidate.composes_with.includes(pattern.id)
      ? "Composes with"
      : candidate.conflicts_with.includes(pattern.id)
        ? "Conflicts with"
        : null;
    const relationship = outgoing ?? incoming;
    return relationship ? [{ pattern: candidate, relationship }] : [];
  });
  const sectionNav = [
    ...(previewFirst ? [{ id: "preview", label: "How it looks" }] : []),
    { id: "overview", label: "What it solves" },
    { id: "interaction", label: interactionNavLabel },
    { id: "dimensions", label: "Who is involved" },
    { id: "behavior-spec", label: "Behavior spec" },
    ...(!previewFirst ? [{ id: "preview", label: "How it looks" }] : []),
    { id: "principles", label: "Guiding principles" },
    { id: "related-patterns", label: "Related patterns" },
    ...extraSections.map(({ id, title }) => ({ id, label: title })),
  ];

  return (
    <main>
      {/* Gradient hero band, the same surface v1's pattern pages use. */}
      <header className="osh-hero v2-pattern-hero">
        <div className="osh-container v2-pattern-hero__inner">
          <nav className="text-sm text-muted" aria-label="Breadcrumb">
            <Link
              href={catalogHref}
              className="underline-offset-2 hover:underline"
            >
              Pattern library
            </Link>
            <span className="px-2 text-faint">/</span>
            <span className="text-subtle">{pattern.name}</span>
          </nav>

          <div className="v2-pattern-hero__grid v2-pattern-hero__grid--manifest">
            <div className="v2-pattern-hero__copy">
              <p className="v2-pattern-hero__eyebrow">Interaction pattern</p>
              <h1 className="v3-pattern-page-title">{pattern.name}</h1>
              <p className="v2-pattern-hero__summary">{pattern.summary}</p>
            </div>
          </div>
        </div>
      </header>

      <PatternSectionNav items={sectionNav} />

      <div className="osh-container v2-pattern-page">
        {previewFirst && <section id="preview" className="v2-pattern-preview"><h2 className="v3-pattern-section-title">How it looks</h2><div className="v2-pattern-preview__body"><Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>{preview ?? <ChannelPreview pattern={pattern} />}</Suspense></div></section>}
        <section
          id="overview"
          className="v2-pattern-prose v2-pattern-prose--outcome"
        >
          <h2 className="v3-pattern-section-title">What it solves</h2>
          {pattern.whatItSolves ? (
            <p>{pattern.whatItSolves}</p>
          ) : (
            <p className="v2-pattern-review-inline">Reader-facing description needs review.</p>
          )}
        </section>

        <section
          id="interaction"
          className={pattern.interactionSteps?.length ? "v2-pattern-interaction" : "v2-pattern-prose"}
        >
          <h2 className="v3-pattern-section-title">How the interaction works</h2>
          {pattern.interactionSteps?.length ? (
            <ol className="v2-pattern-interaction__steps">
              {pattern.interactionSteps.map((step, index) => (
                <li key={step.title}>
                  <span className="v2-pattern-interaction__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          ) : pattern.interactionModel ? (
            <p>{pattern.interactionModel}</p>
          ) : (
            <p className="v2-pattern-review-inline">Interaction sequence needs review.</p>
          )}
        </section>

        <section id="dimensions" className="v2-pattern-levels">
          <div className="v2-pattern-section-head">
            <h2 className="v3-pattern-section-title">Who is involved</h2>
            <p>Where the pattern applies as agents and people take part.</p>
          </div>
          <ul className="v2-pattern-levels__grid">
            {LEVEL_ORDER.map((level) => {
              const note = pattern.level.notes[level];
              const applies = note !== undefined;
              const isPrimary = level === pattern.level.primary;
              return (
                <li key={level} data-applies={applies}>
                  <span className="v2-pattern-levels__check" aria-hidden="true">
                    {applies ? <Check size={16} strokeWidth={2.5} /> : null}
                  </span>
                  <div>
                    <h3>
                      {LEVEL_LABEL[level]}
                      {isPrimary ? <span> · primary setting</span> : null}
                    </h3>
                    {applies ? <span className="sr-only">Applies. </span> : null}
                    <p>{applies ? note : pattern.id === "disclosure-gradient"
                      ? level === "L1"
                        ? "A lone agent has no agent coordination to hide, so there is no disclosure gradient to apply."
                        : "Agent-only exchanges need their operational details directly; an outcome-first view for a person does not apply."
                      : pattern.id === "co-editing-surface"
                        ? level === "L1"
                          ? "This exchange needs several agents contributing to the same document with a person."
                          : "The operator's edits and comments are part of the exchange, so a setting with many agents and no person does not apply."
                      : "Does not apply here."}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="behavior-spec" className="v2-pattern-spec">
          <h2 className="v3-pattern-section-title">Behavior spec</h2>
          <AuthoredSpec pattern={pattern} />
          <details className="v2-pattern-spec__details">
            <summary>See triggers, actions, and spec parts</summary>
            <ul className="v2-pattern-slot-legend" aria-label="Behavior spec parts">
              {SPEC_SLOT_ORDER.map((slot) => (
                <li key={slot} style={{ borderColor: `var(${SPEC_SLOT_VAR[slot]})` }}>
                  <strong style={{ color: `var(${SPEC_SLOT_VAR[slot]})` }}>
                    {SPEC_SLOT_LABEL[slot]}
                  </strong>
                  <span>{SPEC_SLOT_MEANING[slot]}</span>
                </li>
              ))}
            </ul>
            <div className="v2-pattern-facts">
              <FactRow title="When it happens">
                <ul>
                  {pattern.triggers.map((trigger) => <li key={trigger}>{trigger}</li>)}
                </ul>
              </FactRow>
              <FactRow title="What the agent does">
                {modeDescription ? (
                  <p>{modeDescription}</p>
                ) : pattern.id === "disclosure-gradient" ? (
                  <p><b>Signals</b> the outcome first, then <b>explains</b> the rationale, agent handoffs, and full event trace as the operator asks for more. If the result or status changes during the incident, the summary updates while the deeper layers remain available for review.</p>
                ) : pattern.id === "activity-record" ? (
                  <p>The agent signals observable progress by recording tool calls, assumptions, actions, results, and unresolved questions in time order. It explains shifts in its interpretation through the assumptions and outcomes it records; the live view stays brief while the completed record holds more detail.</p>
                ) : pattern.id === "presence-boundary" ? (
                  <p>The agent signals its current activity and declares what it may observe or change. It updates both when its state or access changes.</p>
                ) : pattern.id === "capability-manifest" ? (
                  <p>The agent declares its capabilities and limits, then signals changes to its connection or availability.</p>
                ) : pattern.id === "pre-action-handshake" ? (
                  <p><b>Proposes</b> one action or a choice of available actions and <b>explains</b> the context and consequences. It holds the action until a response arrives; a correction or new evidence updates the handoff and requires a fresh decision.</p>
                ) : pattern.id === "deferred-detail" ? (
                  <p>The agent signals what each phase can decide, what remains open and why, and which new evidence makes the next decision possible. It updates the gate and owner when responsibility moves to another phase.</p>
                ) : pattern.id === "lineage-view" ? (
                  <p>The agent shows why a source is questioned, how decisions and artifacts depend on it, and updates the view when new evidence changes its status.</p>
                ) : pattern.id === "co-editing-surface" ? (
                  <p>One agent drafts the document. Another reads the operator&apos;s edits and comments, then adds to that same document while preserving those contributions. Each change remains attributed to its author.</p>
                ) : pattern.id === "certainty-boundary" ? (
                  <p>The agent declares how each workflow step runs: fixed, agent-selected, or generated. It signals when the path or review gate changes during a run.</p>
                ) : pattern.id === "review-as-dialogue" ? (
                  <p>The agent <b>proposes</b> a draft for review. It uses a decline reason to ask a focused question when needed, then returns a revision with changes marked. A revised version waits for a fresh decision.</p>
                ) : (
                  <p><b>{MODE_LABEL[pattern.mode.primary]}</b>, {mode.definition}</p>
                )}
              </FactRow>
              <FactRow title={pattern.id === "capability-manifest" ? "What a person can do" : "What the receiver can do"}>
                {pattern.id === "disclosure-gradient" ? (
                  <p>Monitor the outcome, open the rationale, inspect which agents contributed and how they handed off work, or open the full trace during a postmortem.</p>
                ) : pattern.id === "activity-record" ? (
                  <p>Inspect an entry and its tool or artifact, correct a recorded assumption, or answer an open question. In a connected workflow, the record can also route a review or reversal action to the host system.</p>
                ) : pattern.id === "presence-boundary" ? (
                  <p>Check the agent&apos;s activity and scope, pause or resume it, narrow its reach, or explicitly widen it.</p>
                ) : pattern.id === "capability-manifest" ? (
                  <p>Check what is available, seek approval for a pending capability, or adjust the agent&apos;s access in settings.</p>
                ) : pattern.id === "pre-action-handshake" ? (
                  <p>Review the proposal or select an available action, then authorize it, correct the plan, decline, or defer. Selecting an option alone does not authorize it. The preview records these decisions locally without performing production actions.</p>
                ) : pattern.id === "deferred-detail" ? (
                  <p>See why a decision is still open, inspect the evidence that unlocks it, and decide whether the next phase can begin.</p>
                ) : pattern.id === "lineage-view" ? (
                  <p>Inspect dependent work, verify the questioned source, and reassess or hold decisions that rely on it with the teams involved.</p>
                ) : pattern.id === "co-editing-surface" ? (
                  <p>Edit the document, comment on a specific part, review the agent&apos;s next revision, and decide whether the shared draft is ready to use.</p>
                ) : pattern.id === "certainty-boundary" ? (
                  <p>Inspect a step&apos;s input, output, and method; check generated work at its review gate; or revise the workflow configuration. The preview illustrates these boundaries but does not run the workflow.</p>
                ) : pattern.id === "review-as-dialogue" ? (
                  <p>Accept the current draft, correct it, decline with a reason, or defer. Answer the agent&apos;s clarification when it asks; review each returned version before using it.</p>
                ) : (
                  <div className="v2-responses">
                    {responses.map((response) => <span key={response} className="v2-tag">{response}</span>)}
                  </div>
                )}
              </FactRow>
            </div>
          </details>
        </section>

        {!previewFirst && <section id="preview" className="v2-pattern-preview">
          <h2 className="v3-pattern-section-title">How it looks</h2>
          <div className="v2-pattern-preview__body">
            <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
              {preview ?? <ChannelPreview pattern={pattern} />}
            </Suspense>
          </div>
        </section>}

        <section id="principles" className="v2-pattern-prose">
          <h2 className="v3-pattern-section-title">Guiding principles</h2>
          {catalogHref.startsWith("/v3/") ? (
            <div className="v3-pattern-principles">
              {principleConnections.map(({ id, why, principle }, index) => (
                <div className="v3-pattern-principles__row" key={id}>
                  <span className="v3-pattern-principles__relation">{index === 0 ? "Primary" : "Also supports"}</span>
                  <div>
                    <Link href={`/v3/principles/${id}`}>{principle.name} <span aria-hidden="true">↗</span></Link>
                    <p>{why}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="v2-pattern-principles v2-pattern-principles--compact">
              <div className="v2-pattern-principles__heading">
                <span>Pattern fit</span>
                <h3>What this pattern supports</h3>
              </div>
              <div className="v2-pattern-principles__list">
                {principleConnections.map(({ id, why, principle }, index) => (
                  <div className="v2-pattern-principles__row" key={id}>
                    <span>{index === 0 ? "Primary" : "Supporting"}</span>
                    <div>
                      <strong>{principle.name}</strong>
                      <p>{why}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <section id="related-patterns" className="v2-pattern-prose">
          <h2 className="v3-pattern-section-title">Related patterns</h2>
          {relatedContent ?? (relatedPatterns.length ? (
            catalogHref.startsWith("/v3/") ? (
              <div className="v3-pattern-related">
                {relatedPatterns.map(({ pattern: related, relationship }) => (
                  <Link key={related.id} href={`${catalogHref}/${related.id}`}>
                    {related.name}<span aria-hidden="true"> ↗</span>
                    <small>{relationship} · {related.summary}</small>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="v2-pattern-related">
                <ul>
                  {relatedPatterns.map(({ pattern: related, relationship }) => (
                    <li key={related.id}>
                      <Link href={`${catalogHref}/${related.id}`}>
                        {related.name} <span>{relationship}</span>
                        <p>{related.summary}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          ) : (
            <p>No directly linked patterns are documented yet.</p>
          ))}
        </section>

        {extraSections.map(({ id, title, content }) => (
          <section key={id} id={id} className="v2-pattern-prose">
            <h2 className="v3-pattern-section-title">{title}</h2>
            {content}
          </section>
        ))}
      </div>
    </main>
  );
}
