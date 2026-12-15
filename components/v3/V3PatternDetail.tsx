"use client";

import Link from "next/link";
import { LEVEL_LABEL, LEVEL_ORDER } from "@/lib/v2/levels";
import type { Pattern } from "@/lib/v2/types";
import { AuthoredSpec } from "@/components/v2/primitives";
import { SPEC_SLOT_LABEL, SPEC_SLOT_MEANING, SPEC_SLOT_ORDER, SPEC_SLOT_VAR } from "@/lib/v2/spec";
import { MODE_LABEL, getMode } from "@/lib/v2/modes";
import { Check } from "lucide-react";
import { getHaxPrinciple } from "@/lib/v2/principles";
import type { PatternPrinciples } from "@/lib/v2/principles";
import { getNewAgenticPreview } from "./NewAgenticPreviews";
import { PatternSectionNav } from "@/components/v2/PatternSectionNav";
import { V3AuthoredPatternPreview } from "@/components/v3/V3AuthoredPatternPreview";
import { PATTERN_REMOVAL_PROPOSALS } from "@/lib/v3/removal-proposals";


type Props = {
  pattern: Pattern;
  principles?: PatternPrinciples;
  relatedPatterns?: { id: string; name: string; summary: string }[];
};

export function V3PatternDetail({ pattern, principles, relatedPatterns = [] }: Props) {
  const reviewFlags = [
    pattern.contentReady === false ? "Pattern content needs review" : null,
    !pattern.whatItSolves ? "Reader-facing description needs review" : null,
    !pattern.interactionSteps || pattern.interactionSteps.length !== 3 ? "Interaction sequence needs review" : null,
    !getNewAgenticPreview(pattern.id) && !["nx-inpainting", "nx-branches", "nx-searching-filtering", "nx-autocomplete", "nx-prompt-enhancer", "nx-preview-output", "nx-variations", "nx-transform"].includes(pattern.id) ? "Pattern-specific preview needs review" : null,
    !principles ? "Guiding-principle mapping needs review" : null,
    relatedPatterns.length === 0 ? "Related-pattern links need review" : null,
  ].filter((flag): flag is string => Boolean(flag));
  return (
    <div className="v3-pattern-detail">
      <Hero pattern={pattern} />
      <PatternSectionNav items={[
        { id: "pattern-preview", label: "How it looks" },
        { id: "pattern-what", label: "What it solves" },
        { id: "pattern-interaction", label: "How the interaction works" },
        { id: "pattern-who", label: "Who is involved" },
        { id: "pattern-spec", label: "Behavior spec" },
        { id: "pattern-principles", label: "Guiding principles" },
        { id: "pattern-related", label: "Related patterns" },
      ]} />
      <Section id="preview" title="How it looks">
        {PATTERN_REMOVAL_PROPOSALS[pattern.id] && <aside className="v3-pattern-review" aria-label="Removal status"><strong className="v3-pattern-card__badge v3-pattern-card__badge--merge">To remove</strong><span>{PATTERN_REMOVAL_PROPOSALS[pattern.id]}</span></aside>}
        <V3AuthoredPatternPreview pattern={pattern} />
      </Section>
      <Section id="what" title="What it solves">
        <p className={pattern.whatItSolves ? "v3-pattern-detail__lede" : "v3-pattern-detail__note"}>
          {pattern.whatItSolves || "Reader-facing description needs review."}
        </p>
      </Section>
      <Section id="interaction" title="How the interaction works">
        {pattern.interactionSteps && pattern.interactionSteps.length > 0 ? (
          <ol className="v2-pattern-interaction__steps v3-pattern-detail__steps">
            {pattern.interactionSteps.map((step, index) => (
              <li key={step.title}>
                <span className="v2-pattern-interaction__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        ) : <p className="v3-pattern-detail__note">Interaction sequence needs review.</p>}
      </Section>
      <Section id="who" title="Who is involved">
        <DimensionTable pattern={pattern} />
      </Section>
      <Section id="spec" title="Behavior spec">
        <BehaviorSpec pattern={pattern} />
      </Section>
      <Section id="principles" title="Guiding principles">
        {principles ? (
          <PrinciplesCallout principles={principles} />
        ) : <p className="v3-pattern-detail__note">Guiding-principle mapping needs review.</p>}
      </Section>
      <Section id="related" title="Related patterns">
        {relatedPatterns.length ? (
          <div className="v3-pattern-related">
            {relatedPatterns.map((related) => <Link key={related.id} href={`/v3/patterns/${related.id}`}>{related.name}<span aria-hidden="true"> ↗</span><small>{related.summary}</small></Link>)}
          </div>
        ) : <p className="v3-pattern-detail__note">Related-pattern links need review.</p>}
        {reviewFlags.length > 0 && <aside className="v3-pattern-review"><strong>Review needed</strong><ul>{reviewFlags.map((flag) => <li key={flag}>{flag}</li>)}</ul></aside>}
      </Section>
    </div>
  );
}

function Hero({
  pattern,
}: {
  pattern: Pattern;
}) {
  return (
    <header className="v3-pattern-detail__hero">
      <div className="v3-pattern-detail__crumb"><Link href="/v3/patterns">Pattern library</Link><span aria-hidden="true">/</span><span>{pattern.name}</span></div>
      <p className="v3-pattern-detail__eyebrow">Interaction pattern</p>
      <h1 className="v3-pattern-page-title">{pattern.name}</h1>
      <p className="v3-pattern-detail__summary">{pattern.summary}</p>
    </header>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className="v3-pattern-detail__section"
      id={`pattern-${id}`}
      aria-labelledby={`pattern-${id}-title`}
    >
      <h2 className="v3-pattern-section-title" id={`pattern-${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

function DimensionTable({ pattern }: { pattern: Pattern }) {
  return (
    <ul className="v2-pattern-levels__grid v3-pattern-dimension-table">
      {LEVEL_ORDER.map((level) => {
        const note = pattern.level.notes[level];
        const isPrimary = pattern.level.primary === level;
        return (
          <li
            key={level}
            className="v3-dimension-table__row"
            data-active={note ? "true" : "false"}
            data-primary={isPrimary ? "true" : "false"}
            data-applies={note ? "true" : "false"}
          >
            <span className="v2-pattern-levels__check" aria-hidden="true">
              {note ? <Check size={16} strokeWidth={2.5} /> : null}
            </span>
            <div>
              <h3>{LEVEL_LABEL[level]}{isPrimary ? <span> · primary setting</span> : null}</h3>
              {note ? <span className="sr-only">Applies. </span> : null}
              <p>{note || "Does not apply here."}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function BehaviorSpec({ pattern }: { pattern: Pattern }) {
  return (
    <div className="v2 v2-pattern-spec v3-authored-pattern-spec">
      <AuthoredSpec pattern={pattern} />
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
          <FactRow title="When it happens">
            <ul>{pattern.triggers.map((trigger) => <li key={trigger}>{trigger}</li>)}</ul>
          </FactRow>
          <FactRow title="What the agent does">
            <p><strong>{MODE_LABEL[pattern.mode.primary]}</strong> — {agentActionDescription(pattern)}</p>
            {pattern.mode.secondary && <p><strong>Also {MODE_LABEL[pattern.mode.secondary].toLowerCase()}:</strong> {getMode(pattern.mode.secondary).definition}</p>}
          </FactRow>
          <FactRow title="What the receiver can do">
            <ul>{(pattern.responses ?? getMode(pattern.mode.primary).responses).map((reply) => <li key={reply}>{reply}</li>)}</ul>
          </FactRow>
        </div>
      </details>
    </div>
  );
}

function FactRow({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="v2-pattern-fact">
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}

function agentActionDescription(pattern: Pattern): string {
  const specific: Record<string, string> = {
    "nx-transform": "Proposes a new format based on existing content and leaves the person to review and refine it.",
    "nx-variations": "Offers versions of the same output and can generate another on request, leaving the person to compare, choose, and edit one.",
    "nx-preview-output": "Proposes a sample of the requested output, then waits for a decision before generating the rest.",
    "nx-inpainting": "Proposes a change to the selected content and identifies the affected area. A specialist contributor is named when involved.",
    "nx-branches": "Proposes approaches and develops the selected path while keeping its assumptions and outputs separate.",
    "nx-searching-filtering": "Proposes explicit criteria inferred from the search and passes them with the results when another agent uses them.",
    "nx-autocomplete": "Proposes a continuation based on the person’s input and available context, leaving it to the person to accept or ignore.",
    "nx-prompt-enhancer": "Proposes a revised request and identifies its additions, leaving it to the person to decide what to send.",
  };
  return specific[pattern.id] ?? getMode(pattern.mode.primary).definition;
}

export function PrinciplesCallout({ principles }: { principles: PatternPrinciples }) {
  const items = [
    { ...principles.primary, relation: "Primary" as const },
    ...(principles.secondary ? [{ ...principles.secondary, relation: "Also supports" as const }] : []),
  ];
  return (
    <div className="v3-pattern-principles">
      {items.map(({ id, why, relation }) => {
        const principle = getHaxPrinciple(id);
        return (
          <div className="v3-pattern-principles__row" key={id}>
            <span className="v3-pattern-principles__relation">{relation}</span>
            <div>
              <Link href={`/v3/principles/${id}`}>
                {principle.name} <span aria-hidden="true">↗</span>
              </Link>
              <p>{why}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
