"use client";

import { useState } from "react";
import { ArrowRight, ArrowUp, Check, ChevronDown, Columns2, FileText, RotateCcw, Sparkles, CircleCheck, MessageSquare, Zap } from "lucide-react";

const original = "Bring all your customer work together in one place";
const proposals = ["All your customer work, in one place", "One place for all your customer work"];

export function TargetedRevisionPreview() {
  const [choice, setChoice] = useState(0);
  const [compare, setCompare] = useState(false);
  const [outcome, setOutcome] = useState<"accepted" | "kept" | null>(null);
  const [message, setMessage] = useState("");
  const [instruction, setInstruction] = useState("");
  const [followups, setFollowups] = useState<string[]>([]);

  function sendInstruction() {
    const text = instruction.trim();
    if (!text) return;
    setFollowups([...followups, text]);
    setInstruction("");
    setChoice((choice + 1) % proposals.length);
    setCompare(false);
    setMessage("Sample revision shown. No agent is connected in this preview.");
  }

  function reset() {
    setChoice(0);
    setCompare(false);
    setOutcome(null);
    setMessage("");
    setInstruction("");
    setFollowups([]);
  }

  return (
    <div>
      <div className="v2-preview-channel-group"><span>Appears in</span><div className="v2-resp" data-tone="primary">Shared UI</div></div>
      <div className="targeted-stage">
        <div className="targeted-app" aria-label="Targeted revision in a shared document">
          <header className="targeted-header">
            <div className="targeted-identity"><span className="targeted-mark">W</span><span><strong>Launch workspace</strong><small>Campaign draft</small></span><ChevronDown size={14} aria-hidden="true" /></div>
            <span className="targeted-status"><span /> Editing</span>
          </header>
          <div className="targeted-workspace">
            <div className="targeted-document">
              <div className="targeted-document-bar"><span><FileText size={14} aria-hidden="true" /> Launch page</span><span><Check size={13} aria-hidden="true" /> Saved</span></div>
              <div className="targeted-page">
                <div className="targeted-page-nav"><span><span className="targeted-page-mark">W</span> workspace</span><span>Product&nbsp;&nbsp; Solutions&nbsp;&nbsp; About</span></div>
                <div className="targeted-page-content">
                  <p className="targeted-overline"><span /> Introducing Workspace</p>
                  <div className="targeted-selection" data-selected={!outcome}>
                    {!outcome && <span className="targeted-selection-label"><Check size={11} aria-hidden="true" /> Selected text</span>}
                    <h3 className="targeted-headline" data-selected={!outcome}>{outcome === "accepted" ? proposals[choice] : original}</h3>
                  </div>
                  <p className="targeted-body">Give your team a clearer view of every conversation, task, and next step.</p>
                  <span className="targeted-page-cta">Explore workspace <ArrowRight size={13} aria-hidden="true" /></span>
                </div>
                <div className="targeted-page-art" aria-hidden="true"><div className="targeted-art-orb" /><div className="targeted-art-window"><div className="targeted-art-heading"><span className="targeted-art-icon"><Zap size={14} /></span><span><strong>Team workspace</strong><small>Everything in sync</small></span></div><div className="targeted-art-row"><span><CircleCheck size={14} /> Launch checklist</span><b>Done</b></div><div className="targeted-art-row"><span><MessageSquare size={14} /> Customer feedback</span><b>4 new</b></div><div className="targeted-art-footer"><span className="targeted-art-faces"><i>J</i><i>M</i><i>A</i></span><span>Working together</span></div></div></div>
              </div>
              <div className="targeted-metadata"><span className="targeted-selection-dot" /><span><strong>{outcome === "accepted" ? "Revision applied" : outcome === "kept" ? "Original kept" : "Text selected"}</strong><small>{outcome ? "Your choice is reflected in the draft." : "Only this text is proposed for revision."}</small></span></div>
            </div>
            <aside className="targeted-review" aria-label="Agent revision">
              <div className="targeted-identity"><span className="targeted-avatar"><Sparkles size={17} aria-hidden="true" /></span><span><strong>Writing agent</strong><small>Suggested edit</small></span><span className="targeted-ready">Ready to review</span></div>
              <div className="targeted-conversation">
                <div className="targeted-user-turn"><span>You</span><div className="targeted-instruction"><div className="targeted-quoted-selection"><span>Selected text</span><p>{original}</p></div><p>Make this more concise.</p></div></div>
                {followups.length > 0 && <div className="targeted-earlier-response"><span className="targeted-turn-avatar"><Sparkles size={13} aria-hidden="true" /></span><div><strong>Writing agent</strong><p>Here’s a shorter version:</p><div className="targeted-earlier-proposal">{proposals[0]}</div></div></div>}
                {followups.map((text, index) => <div className="targeted-user-turn" key={index}><span>You</span><div className="targeted-instruction"><p>{text}</p></div></div>)}
                {!outcome && <>
                <div className="targeted-agent-turn"><span className="targeted-turn-avatar"><Sparkles size={13} aria-hidden="true" /></span><div><strong>Writing agent</strong><p>{followups.length ? "Here’s another sample revision:" : "Here’s a shorter version:"}</p></div></div>
                <div className="targeted-proposal"><span><Sparkles size={12} aria-hidden="true" /> Proposed revision</span><p>{proposals[choice]}</p><small>For the selected text</small></div>
                <button className="targeted-compare" type="button" aria-expanded={compare} onClick={() => setCompare(!compare)}><Columns2 size={14} aria-hidden="true" /> {compare ? "Hide original" : "Compare with original"}</button>
                {compare && <div className="targeted-original"><span>Original</span><p>{original}</p></div>}
                <div className="targeted-actions">
                  <button className="targeted-primary" type="button" onClick={() => { setOutcome("accepted"); setMessage("Revision accepted in this preview."); }}>Accept revision</button>
                  <button type="button" onClick={() => { setChoice((choice + 1) % proposals.length); setMessage("Another sample revision is ready for review."); }}><RotateCcw size={13} aria-hidden="true" /> Try another</button>
                  <button type="button" onClick={() => { setOutcome("kept"); setMessage("Original text kept in this preview."); }}>Keep original</button>
                </div>
              </>}
              <p className="targeted-result" role="status" aria-live="polite">{message}</p>
              {outcome && <button className="targeted-reset" type="button" onClick={reset}>Reset example</button>}
              {!outcome && <form className="targeted-composer" onSubmit={(event) => { event.preventDefault(); sendInstruction(); }}><label htmlFor="targeted-refinement">Refine the request</label><div><input id="targeted-refinement" value={instruction} onChange={(event) => setInstruction(event.target.value)} placeholder="e.g. Make it warmer" /><button type="submit" aria-label="Send refinement" disabled={!instruction.trim()}><ArrowUp size={15} aria-hidden="true" /></button></div></form>}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
