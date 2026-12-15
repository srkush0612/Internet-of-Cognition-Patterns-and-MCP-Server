"use client";

import { useRef, useState } from "react";
import { Sparkles } from "lucide-react";

const topics = {
  adoption: {
    label: "Adoption trends",
    source: "Reviewed weekly usage by team",
    title: "Most of the decline came from Sales",
    body: "Sales accounted for roughly two-thirds of the drop after its onboarding sessions ended. Support usage held steady. That points to a team-specific adoption problem.",
  },
  support: {
    label: "Support issues",
    source: "Checked both open tickets",
    title: "The export issue is blocking a weekly report",
    body: "Acme still uses a manual workaround for its weekly report. The second ticket concerns a display issue and has no reported impact on daily work.",
  },
  contract: {
    label: "Contract history",
    source: "Reviewed last year’s renewal notes",
    title: "Acme asked for an adoption review last year",
    body: "The notes say Acme wanted evidence that new hires were using the workspace. The account team planned a quarterly review, and the notes record only the first one.",
  },
};
type Topic = keyof typeof topics;
type Passage = { topic: "adoption" | "support"; quote: string };
type FollowUp = { topic: Topic; request: string };

export function ExploreInDepthPreview() {
  const [passage, setPassage] = useState<Passage | null>(null);
  const [followUps, setFollowUps] = useState<FollowUp[]>([]);
  const adoption = useRef<HTMLButtonElement>(null);
  const support = useRef<HTMLButtonElement>(null);

  function captureSelection() {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return;
    const quote = selection.toString().trim();
    if (!quote) return;
    for (const [topic, ref] of [["adoption", adoption], ["support", support]] as const) {
      if (ref.current?.contains(selection.anchorNode) && ref.current.contains(selection.focusNode)) {
        setPassage({ topic, quote });
        return;
      }
    }
  }

  function explainPassage() {
    if (!passage) return;
    const request = `Explain more about “${passage.quote}”.`;
    setFollowUps(current => [...current, { topic: passage.topic, request }]);
    window.getSelection()?.removeAllRanges();
    (passage.topic === "adoption" ? adoption : support).current?.focus();
    setPassage(null);
  }

  return (
    <div className="po-stage depth-preview">
      <div className="depth-app" aria-label="Acme renewal conversation">
        <header>
          <span className="depth-icon"><Sparkles size={15} aria-hidden="true" /></span>
          <div><strong>Account agent</strong><small>Acme renewal</small></div>
        </header>
        <div className="depth-thread">
          <p className="depth-you">What’s putting Acme’s renewal at risk?</p>
          <div className="depth-turn">
            <span className="depth-icon"><Sparkles size={15} aria-hidden="true" /></span>
            <div>
              <strong>Account agent</strong>
              <p className="depth-summary" onMouseUp={captureSelection} onTouchEnd={captureSelection}>
                Acme’s renewal is at risk.{" "}
                <button ref={adoption} type="button" className="depth-passage" aria-pressed={passage?.topic === "adoption"} onClick={() => {
                  if (window.getSelection()?.isCollapsed !== false) setPassage({ topic: "adoption", quote: "Workspace usage fell 28% this quarter" });
                }}>Workspace usage fell <b>28% this quarter</b></button>, and{" "}
                <button ref={support} type="button" className="depth-passage" aria-pressed={passage?.topic === "support"} onClick={() => {
                  if (window.getSelection()?.isCollapsed !== false) setPassage({ topic: "support", quote: "two support cases are still open" });
                }}>two support cases are still open</button>.
              </p>
              {passage && <div className="depth-selection"><q>{passage.quote}</q><button type="button" onClick={explainPassage}>Explain more</button></div>}
              <fieldset>
                <legend>Investigate further</legend>
                {(Object.keys(topics) as Topic[]).map(topic => {
                  const request = `Dig into ${topics[topic].label.toLowerCase()}.`;
                  const asked = followUps.some(item => item.request === request);
                  return <button key={topic} type="button" aria-pressed={asked} aria-disabled={asked} onClick={() => {
                    if (!asked) setFollowUps(current => [...current, { topic, request }]);
                  }}>{topics[topic].label} <span aria-hidden="true">↗</span></button>;
                })}
              </fieldset>
              <div role="log" aria-label="Follow-up analysis">
                {followUps.map(({ topic, request }, index) => (
                  <section className="depth-detail" key={index}>
                    <p className="depth-choice">{request}</p>
                    <div className="depth-answer">
                      <small>Account agent · {topics[topic].source}</small>
                      <h3>{topics[topic].title}</h3>
                      <p>{topics[topic].body}</p>
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
