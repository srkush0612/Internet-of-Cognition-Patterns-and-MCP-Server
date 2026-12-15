"use client";

import { useState } from "react";
import { ArrowRight, Layers, SlidersHorizontal, Sparkles, TrendingUp } from "lucide-react";

const paths = {
  adoption: {
    title: "Improve adoption",
    request: "Explore an adoption-focused approach.",
    response: "I’d start with a usage review and a conversation with the team lead. This path assumes the current plan still fits.",
    assumption: "Low usage reflects onboarding gaps, not a change in needs.",
    recommendation: "Usage review and onboarding support",
    shortAssumption: "The current plan still fits",
    question: "Why has usage fallen?",
  },
  plan: {
    title: "Revise the plan",
    request: "Explore a revised contract that fits their current needs.",
    response: "I’d review Acme’s current usage and contract terms, then prepare options for a plan that matches their needs.",
    assumption: "The team’s needs have changed since the original agreement.",
    recommendation: "Review plan size and contract terms",
    shortAssumption: "Acme’s needs have changed",
    question: "What capacity does Acme need?",
  },
} as const;
type Path = keyof typeof paths;

export function BranchExplorationPreview() {
  const [active, setActive] = useState<Path | null>(null);
  const selected = active ? paths[active] : null;

  return <div>
    <div className="v2-preview-channel-group"><span>Appears in</span><div className="v2-resp" data-tone="primary">Shared UI</div></div>
    <div className="branch-stage">
      <div className="branch-app" aria-label="Branch exploration in an account workspace">
        <header className="branch-header"><div className="branch-brand"><span className="branch-mark">A</span><div><strong>Account workspace</strong><small>Acme renewal</small></div></div><span className="branch-saved"><i /> Draft saved</span></header>
        <div className="branch-main">
          <div className="branch-kicker">Renewal planning <span>/</span> Acme</div>
          <h3>Explore renewal approaches</h3><p className="branch-subtitle">Explore directions together before deciding how to move forward.</p>
          <div className="branch-context"><span className="branch-context-icon"><Layers size={16} aria-hidden="true" /></span><div><strong>Shared starting point</strong><p>Renewal in 90 days · Usage down 28% · 2 open support issues</p></div><span className="branch-context-tag">Both paths</span></div>
          <section className="branch-thread" aria-label="Renewal planning conversation">
            <header className="branch-thread-header"><div><span className="branch-dot" /><strong>Renewal planning</strong><small>Conversation</small></div><span>Shared starting point</span></header>
            <div className="branch-user"><span>You</span><p>What are our options for Acme’s renewal?</p></div>
            <div className="branch-agent"><span className="branch-avatar"><Sparkles size={14} aria-hidden="true" /></span><div><div className="branch-byline"><strong>Account agent</strong><span>Just now</span></div><p>There are two approaches we can explore. Each starts from the same account history, but leads to a different conversation.</p></div></div>
            <div className="branch-comparison"><div className="branch-comparison-heading"><strong>Two approaches for Acme</strong><span>Choose a path to explore</span></div>
              <div className="branch-grid">{(Object.keys(paths) as Path[]).map((id) => { const path = paths[id]; return <article key={id} data-active={active === id}><span className="branch-path-icon">{id === "adoption" ? <TrendingUp size={16} aria-hidden="true" /> : <SlidersHorizontal size={16} aria-hidden="true" />}</span><h4>{path.title}</h4><dl><dt>Recommendation</dt><dd>{path.recommendation}</dd><dt>Key assumption</dt><dd>{path.shortAssumption}</dd><dt>Open question</dt><dd>{path.question}</dd></dl><button type="button" aria-pressed={active === id} onClick={() => setActive(id)}>{active === id ? "Viewing this path" : "Explore this path"} <ArrowRight size={14} aria-hidden="true" /></button></article>; })}</div>
            </div>
            <div className="branch-result" aria-live="polite">{selected && <><div className="branch-result-heading"><span className="branch-dot" /><strong>{selected.title}</strong><span>Branch conversation</span></div><div className="branch-user"><span>You</span><p>{selected.request}</p></div><div className="branch-agent"><span className="branch-avatar"><Sparkles size={14} aria-hidden="true" /></span><div><div className="branch-byline"><strong>Account agent</strong><span>Just now</span></div><p>{selected.response}</p><div className="branch-insight"><span>Key assumption</span><p>{selected.assumption}</p></div></div></div></>}</div>
          </section>
        </div>
      </div>
    </div>
  </div>;
}
