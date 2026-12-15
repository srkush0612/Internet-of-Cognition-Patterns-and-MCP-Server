"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PatternPager } from "@/components/PatternPager";
import { StatusBadge } from "@/components/StatusBadge";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import {
  BackingSignal,
  CategoryLabel,
  ReasoningTag,
} from "@/components/PatternTaxonomy";
import {
  getPattern,
  isEvidencePending,
  type Pattern,
} from "@/lib/patterns";
import {
  anonymizeAttribution,
  anonymizeParticipants,
} from "@/lib/evidence-privacy";
import {
  PATTERN_SECTIONS,
  type PatternSectionId,
} from "@/lib/pattern-sections";
import {
  PATTERN_INBOX,
  PATTERN_STANDALONE,
} from "@/components/patterns/pattern-registry";
import { PresenceAboutStates } from "@/components/patterns/PresenceAboutStates";

const FACT_CHIPS: Record<string, string[]> = {
  "presence-boundary": [
    "States: idle · observing · working · waiting · acting",
    "Scope: watching vs can-act-on",
    "Controls: pause · narrow · widen",
  ],
  "credential-boundary": [
    "Federated access",
    "Parallel reasoning",
    "Converged outcome",
  ],
  "memory-commitment-review": [
    "Attribution on stale beliefs",
    "Acknowledge · restore · revoke",
    "Commitment record",
  ],
  "shared-cognitive-state": ["Goals", "Assumptions", "Conflicts"],
};

const DEFAULT_FACT_CHIPS = [
  "Operator-facing",
  "Human-in-the-loop",
  "Inspectable",
];

function getFactChips(pattern: Pattern): string[] {
  return pattern.factChips ?? FACT_CHIPS[pattern.slug] ?? DEFAULT_FACT_CHIPS;
}

function ComponentPreview({
  pattern,
  compact = false,
}: {
  pattern: Pattern;
  compact?: boolean;
}) {
  const Standalone = PATTERN_STANDALONE[pattern.slug];
  if (Standalone) {
    return <Standalone compact={compact} />;
  }

  return (
    <div
      className={
        compact
          ? "component-preview-card component-preview-card--compact"
          : "component-preview-card"
      }
    >
      <p className="component-preview-card__title">{pattern.title}</p>
      <p className="component-preview-card__body">{pattern.example}</p>
    </div>
  );
}

function InboxDemo({ pattern }: { pattern: Pattern }) {
  const Inbox = PATTERN_INBOX[pattern.slug];
  if (Inbox) {
    return <Inbox />;
  }

  const inboxMessage = `I'm surfacing this because ${pattern.oneliner.charAt(0).toLowerCase()}${pattern.oneliner.slice(1)}`;

  return (
    <div className="inbox-demo">
      <aside className="inbox-demo__sidebar" aria-label="Agents">
        {["Orchestrator", "Specialist", "Reviewer"].map((agent) => (
          <div
            key={agent}
            className={`inbox-demo__agent ${
              agent === "Specialist" ? "inbox-demo__agent--active" : ""
            }`}
          >
            {agent}
          </div>
        ))}
      </aside>
      <div className="inbox-demo__main">
        <div className="inbox-demo__bubble">
          <span className="inbox-demo__bubble-label">Specialist</span>
          <p className="inbox-demo__bubble-text">{inboxMessage}</p>
        </div>
        <div className="inbox-demo__embedded">
          <span className="inbox-demo__tag">Specialist · live component</span>
          <ComponentPreview pattern={pattern} compact />
        </div>
      </div>
    </div>
  );
}

function BackingSummary({ pattern }: { pattern: Pattern }) {
  if (!pattern.backingStrength) return null;

  return (
    <div
      className={`backing-summary backing-summary--${pattern.backingStrength.toLowerCase()}`}
    >
      <div className="backing-summary__row">
        <span className="backing-summary__label">Research backing</span>
        <span className="backing-summary__strength">
          {pattern.backingStrength}
        </span>
        {pattern.participants ? (
          <span className="backing-summary__participants">
            {anonymizeParticipants(pattern.participants)}
          </span>
        ) : null}
      </div>
      {pattern.researchNote ? (
        <p className="backing-summary__note">{pattern.researchNote}</p>
      ) : null}
    </div>
  );
}

function EvidenceSection({ pattern }: { pattern: Pattern }) {
  const pending = isEvidencePending(pattern);
  const hasEvidence = Boolean(pattern.evidence && pattern.evidence.length > 0);

  return (
    <>
      <BackingSummary pattern={pattern} />
      {pending || !hasEvidence ? (
        <p className="evidence-pending">
          Research validation pending: no verbatim quote confirmed yet.
        </p>
      ) : (
        <ul className="evidence-list">
          {pattern.evidence!.map((item, index) => (
            <li key={index}>
              <blockquote className="evidence-quote">
                <p className="evidence-quote__text">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <cite className="evidence-quote__cite">
                  {anonymizeAttribution(item.attribution)}
                </cite>
              </blockquote>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function PairsWithFooter({
  pattern,
  themed = false,
}: {
  pattern: Pattern;
  themed?: boolean;
}) {
  if (!pattern.pairsWith) return null;

  const paired = getPattern(pattern.pairsWith);
  if (!paired) return null;

  const patternBase = themed ? "/design-system/patterns" : "/patterns";

  return (
    <Link href={`${patternBase}/${paired.slug}`} className="pairs-card">
      <span className="pairs-card__label">Pairs with →</span>
      <span className="pairs-card__name">{paired.title}</span>
    </Link>
  );
}

export function PatternDetailShell({
  pattern,
  slug,
  themed = false,
}: {
  pattern: Pattern;
  slug: string;
  themed?: boolean;
}) {
  const [activeSection, setActiveSection] = useState<PatternSectionId>("preview");
  const [activePreview, setActivePreview] = useState<"standalone" | "inbox">("standalone");
  const isScrollingRef = useRef(false);
  const sectionVisibilityRef = useRef<Map<string, IntersectionObserverEntry>>(
    new Map(),
  );

  const scrollToSection = useCallback((id: PatternSectionId) => {
    const el = document.getElementById(id);
    if (!el) return;

    isScrollingRef.current = true;
    setActiveSection(id);
    el.scrollIntoView({ behavior: "smooth", block: "start" });

    window.setTimeout(() => {
      isScrollingRef.current = false;
    }, 900);
  }, []);

  const stickyTop = themed ? "top-0" : "top-[4.5rem]";

  const sectionNav = (
    <nav
      className="pattern-section-nav"
      aria-label="Section navigation"
    >
      {PATTERN_SECTIONS.map((section) => (
        <button
          key={section.id}
          type="button"
          className={`relative whitespace-nowrap pb-2.5 text-sm font-medium transition ${
            activeSection === section.id
              ? "text-ink"
              : "text-muted hover:text-ink"
          }`}
          aria-current={activeSection === section.id ? "true" : undefined}
          onClick={() => scrollToSection(section.id)}
        >
          {section.label}
          {activeSection === section.id ? (
            <span
              className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-accent"
              aria-hidden
            />
          ) : null}
        </button>
      ))}
    </nav>
  );

  useEffect(() => {
    const visibility = sectionVisibilityRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isScrollingRef.current) return;

        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibility.set(entry.target.id, entry);
          } else {
            visibility.delete(entry.target.id);
          }
        }

        const visible = [...visibility.values()].sort(
          (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
        );

        if (visible[0]) {
          setActiveSection(visible[0].target.id as PatternSectionId);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
    );

    for (const section of PATTERN_SECTIONS) {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    }

    return () => {
      observer.disconnect();
      visibility.clear();
    };
  }, []);

  const factChips = getFactChips(pattern);
  const hasCustomStandalone = Boolean(PATTERN_STANDALONE[pattern.slug]);
  const hasCustomInbox = Boolean(PATTERN_INBOX[pattern.slug]);
  const hasHandAuthoredAboutCopy = ["presence-boundary", "credential-boundary"].includes(pattern.slug);
  const reviewFlags = [
    !pattern.whatItSolves && !hasHandAuthoredAboutCopy ? "What it solves copy needs review" : null,
    !pattern.interactionModel && !hasHandAuthoredAboutCopy ? "Interaction description needs review" : null,
    !hasCustomStandalone || !hasCustomInbox ? "One or more experience previews use a generic example" : null,
    !pattern.pairsWith ? "Related-pattern link is not mapped" : null,
    isEvidencePending(pattern) ? "Research evidence is pending" : null,
  ].filter((flag): flag is string => Boolean(flag));

  return (
    <div className="min-h-screen bg-bg">
      {/* Same hero surface as the gallery, so a pattern page reads as the
          gallery card opened up rather than a different site. */}
      <header className={themed ? undefined : "osh-hero"}>
        <div className="osh-container pt-8 sm:pt-10">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <Breadcrumb
              items={
                themed
                  ? [
                      { label: "Patterns", href: "/design-system" },
                      { label: "Design system", href: "/design-system" },
                      { label: pattern.title },
                    ]
                  : [
                      { label: "Patterns", href: "/gallery" },
                      { label: pattern.title },
                    ]
              }
            />
            {themed ? <ThemeSwitcher /> : null}
          </div>

          {/* The two taxonomies and the evidence signal, in the same shapes and
              colours the gallery card used to get here. */}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <CategoryLabel category={pattern.category} />
            <ReasoningTag reasoning={pattern.reasoning} />
            <BackingSignal pattern={pattern} />
            <StatusBadge pattern={pattern} />
          </div>

          <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {pattern.title}
          </h1>
          <p className="mt-2 max-w-3xl pb-6 text-lg text-muted">
            {pattern.oneliner}
          </p>
        </div>
      </header>

      <div
        className={`sticky ${stickyTop} z-40 border-b border-line bg-bg/95 backdrop-blur-md`}
      >
        <div className="osh-container flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p className="truncate font-heading text-base font-semibold text-ink sm:max-w-[40%]">
            {pattern.title}
          </p>
          {sectionNav}
        </div>
      </div>

      <main className="osh-container py-10 sm:py-12">
        <div className="pattern-scroll">
          <aside className="pattern-scroll-rail" aria-label="Section shortcuts">
            {PATTERN_SECTIONS.map((section) => (
              <button
                key={section.id}
                type="button"
                className="pattern-scroll-rail__dot"
                data-active={activeSection === section.id ? "true" : undefined}
                aria-label={section.label}
                onClick={() => scrollToSection(section.id)}
              />
            ))}
          </aside>

          <section id="preview" className="pattern-section">
            <h2 className="pattern-section__heading">Live preview</h2>
            <div className="pattern-experience-tabs" role="tablist" aria-label="Preview experience">
              <button id="pattern-tab-standalone" type="button" role="tab" aria-controls="pattern-preview-panel" aria-selected={activePreview === "standalone"} onClick={() => setActivePreview("standalone")}>Standalone</button>
              <button id="pattern-tab-context" type="button" role="tab" aria-controls="pattern-preview-panel" aria-selected={activePreview === "inbox"} onClick={() => setActivePreview("inbox")}>In context</button>
            </div>
            <div id="pattern-preview-panel" className="pattern-section__centered" role="tabpanel" aria-labelledby={activePreview === "standalone" ? "pattern-tab-standalone" : "pattern-tab-context"}>
              {activePreview === "standalone" ? <ComponentPreview pattern={pattern} /> : <InboxDemo pattern={pattern} />}
            </div>
          </section>

          <section id="about" className="pattern-section">
            <h2 className="pattern-section__heading">Description</h2>
            <p className="callout">{pattern.explanation}</p>
            {pattern.slug === "presence-boundary" ? (
              <>
                <h3 className="pattern-section__subheading">What it solves</h3>
                <p className="pattern-section__text">
                  A long-running agent is rarely just on or off. It may be quietly
                  observing, working in the background, waiting on you, or actively
                  changing something in the world. When that state is invisible,
                  people either over-trust an agent that has gone quiet or get
                  surprised when it acts. This component makes the agent&apos;s
                  current state and its scope continuously visible, and puts the
                  brakes right next to the signal.
                </p>
                <h3 className="pattern-section__subheading">Interaction model</h3>
                <p className="pattern-section__text">
                  One status orb shows the live state with a short activity line. A
                  five-step track places that state on the idle-to-acting spectrum.
                  A scope panel separates what the agent is <em>watching</em> from
                  what it can <em>act on</em>, with an access level. Two controls
                  steer it: Pause stops all activity, and Narrow shrinks the action
                  boundary one step at a time (down to read-only), with Widen to
                  reverse.
                </p>
                <div className="fact-chips">
                  {factChips.map((chip) => (
                    <span key={chip} className="fact-chip">
                      {chip}
                    </span>
                  ))}
                </div>
                <h3 className="pattern-section__subheading">States</h3>
                <PresenceAboutStates />
                <h3 className="pattern-section__subheading">Where it embeds</h3>
                <p className="pattern-section__text">
                  Agent inbox (shown), workflow builder, enterprise dashboard, or as
                  a persistent chrome element in any surface where an agent runs.
                  It is the entry point for the set: the{" "}
                  <strong>Authority Gradient</strong> defines how far Acting can
                  go, the <strong>Background Work Ledger</strong> records what
                  happened while it worked, and its state feeds the{" "}
                  <strong>Shared Cognitive State</strong> presence strip.
                </p>
              </>
            ) : pattern.slug === "credential-boundary" ? (
              <>
                <h3 className="pattern-section__subheading">What it solves</h3>
                <p className="pattern-section__text">
                  Multi-agent systems are often pitched as more capable than a
                  single agent, but that case is easy to argue against: why not
                  just build one really good agent? The honest answer is usually
                  you could, except in environments where access itself is
                  partitioned, legally, technically, or organizationally, and no
                  single agent, however capable, is permitted to hold both sides.
                  Credential Boundary makes that partition the reason multiple
                  agents exist, not an afterthought. Each agent&apos;s restricted
                  access is shown as a property of the system, not a limitation to
                  design around.
                </p>
                <h3 className="pattern-section__subheading">Interaction model</h3>
                <p className="pattern-section__text">
                  Two agents reason in parallel, each visibly scoped to only the
                  data they are authorized to see. A boundary marker sits between
                  them, persistent and not collapsible, so the restriction reads as
                  structural rather than incidental. Each agent&apos;s reasoning
                  steps build independently toward a partial conclusion, and an
                  explicit cannot-see line names what is withheld. The two trails
                  converge into a single outcome only when both have finished
                  reasoning. The outcome card states plainly that resolution
                  required both perspectives and that neither agent could have
                  reached it alone.
                </p>
                <div className="fact-chips">
                  {factChips.map((chip) => (
                    <span key={chip} className="fact-chip">
                      {chip}
                    </span>
                  ))}
                </div>
              </>
            ) : (
              <>
                {pattern.whatItSolves ? (
                  <>
                    <h3 className="pattern-section__subheading">
                      What it solves
                    </h3>
                    <p className="pattern-section__text">
                      {pattern.whatItSolves}
                    </p>
                  </>
                ) : null}
                <h3 className="pattern-section__subheading">Interaction model</h3>
                <p className="pattern-section__text">
                  {pattern.slug === "deferred-detail"
                    ? "tbd"
                    : (pattern.interactionModel ?? pattern.example)}
                </p>
                {pattern.note ? (
                  <p className="pattern-section__text pattern-section__text--note">
                    {pattern.note}
                  </p>
                ) : null}
                <div className="fact-chips">
                  {factChips.map((chip) => (
                    <span key={chip} className="fact-chip">
                      {chip}
                    </span>
                  ))}
                </div>
                {pattern.whereItEmbeds ? (
                  <>
                    <h3 className="pattern-section__subheading">
                      Where it embeds
                    </h3>
                    <p className="pattern-section__text">
                      {pattern.whereItEmbeds}
                    </p>
                  </>
                ) : null}
              </>
            )}
          </section>

          <section id="evidence" className="pattern-section">
            <h2 className="pattern-section__heading">Evidence</h2>
            <EvidenceSection pattern={pattern} />
          </section>

          <section id="related" className="pattern-section">
            <h2 className="pattern-section__heading">Related patterns</h2>
            <PairsWithFooter pattern={pattern} themed={themed} />
            {reviewFlags.length ? (
              <aside className="pattern-review" aria-label="Content review needed">
                <strong>Review needed</strong>
                <ul>{reviewFlags.map((flag) => <li key={flag}>{flag}</li>)}</ul>
              </aside>
            ) : <p className="pattern-section__text">No further review items identified.</p>}
          </section>

          <div className="mt-12 border-t border-line pt-8">
            <PatternPager slug={slug} themed={themed} />
          </div>
        </div>
      </main>
    </div>
  );
}
