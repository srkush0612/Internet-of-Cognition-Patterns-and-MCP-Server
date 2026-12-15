"use client";

import { useState } from "react";
import { ArrowUp, Sparkles } from "lucide-react";

const suggestions = {
  start: ["Summarize this quarter’s renewal risks", "Draft a follow-up for Acme", "Which accounts need attention?"],
  followup: ["Why is Acme at risk?", "Draft an outreach email", "Show the other accounts"],
};

/** A local conversation preview. Suggestions fill the composer and never send automatically. */
export function SuggestionsPreview() {
  const [view, setView] = useState<"start" | "followup">("start");
  const [input, setInput] = useState("");
  const [sent, setSent] = useState("");

  function switchView(next: "start" | "followup") { setView(next); setInput(""); setSent(""); }
  function send() { const value = input.trim(); if (!value) return; setSent(value); setInput(""); }

  return (
    <div className="v3-authored-preview">
      <div className="v2-preview v2-preview--manifest v3-suggestions-stage">
        <div className="v3-suggestions-preview">
          <header className="v3-suggestions-header"><span className="v3-suggestions-avatar" aria-hidden="true"><Sparkles size={16} /></span><div><strong>Account agent</strong><span>Renewal workspace</span></div><span className="v3-suggestions-ready">Available</span></header>
          <div className="v3-suggestions-views" role="group" aria-label="Example moment"><span>Example</span><button type="button" aria-pressed={view === "start"} onClick={() => switchView("start")}>Starting a conversation</button><button type="button" aria-pressed={view === "followup"} onClick={() => switchView("followup")}>After a response</button></div>
          <div className="v3-suggestions-thread">
            {view === "start" ? <div className="v3-suggestions-welcome"><span className="v3-suggestions-avatar v3-suggestions-avatar--large" aria-hidden="true"><Sparkles size={20} /></span><h3>What would you like to work on?</h3><p>Ask about your accounts, or choose a starting point.</p></div> : <div className="v3-suggestions-answer"><span className="v3-suggestions-avatar" aria-hidden="true"><Sparkles size={15} /></span><div><strong>Account agent</strong><p>Three accounts need renewal attention this quarter. Acme has the highest contract value and a recent decline in usage.</p></div></div>}
            {sent && <div className="v3-suggestions-sent" role="status"><span>You</span><p>{sent}</p><small>Sent in this preview. No agent is connected.</small></div>}
            <div className="v3-suggestions-options"><span>{view === "start" ? "Try asking" : "Continue with"}</span><div>{suggestions[view].map((suggestion) => <button type="button" key={suggestion} onClick={() => setInput(suggestion)}>{suggestion}</button>)}</div></div>
            <div className="v3-suggestions-composer"><label htmlFor="suggestions-input">Your request</label><div><textarea id="suggestions-input" rows={2} placeholder="Ask about your accounts…" value={input} onChange={(event) => setInput(event.target.value)} /><button type="button" onClick={send} disabled={!input.trim()} aria-label="Send request"><ArrowUp size={17} aria-hidden="true" /></button></div><p>Choosing a suggestion fills the request. Edit it before sending.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
