"use client";

import { useRef, useState } from "react";
import { Sparkles, Presentation, PanelRightOpen, X, ArrowUp } from "lucide-react";

const initialOutline = "02–03  Account and renewal context\n04–05  Usage and adoption trends\n06–07  Open support issues\n08–10  Risks and recommended next steps";

export function PreviewOutputPreview() {
  const [open, setOpen] = useState(true);
  const [editing, setEditing] = useState(false);
  const [outline, setOutline] = useState(initialOutline);
  const [draft, setDraft] = useState(initialOutline);
  const feedbackRef = useRef<HTMLTextAreaElement>(null);
  const [sentFeedback, setSentFeedback] = useState("");
  const [feedback, setFeedback] = useState("");
  const [revised, setRevised] = useState(false);
  const [creating, setCreating] = useState(false);
  const [notice, setNotice] = useState("");
  function reset() { setOpen(true); setEditing(false); setOutline(initialOutline); setDraft(initialOutline); setSentFeedback(""); setFeedback(""); setRevised(false); setCreating(false); setNotice(""); }
  function saveOutline() {
    if (!draft.trim()) { setNotice("Add at least one outline item."); return; }
    setOutline(draft); setEditing(false); setNotice("Outline updated in this preview.");
  }
  function revise() {
    if (!/support/i.test(feedback)) { setNotice("This sample demonstrates the request to lead with support issues."); return; }
    setSentFeedback(feedback.trim()); setFeedback(""); setRevised(true); setOpen(true); setNotice("Revised sample shown in the presentation. The remaining slides have not been created.");
  }
  function createRemaining() {
    if (editing) { setNotice("Save the outline before continuing."); return; }
    setCreating(true); setNotice("Simulated: preparing the remaining 9 slides using the current direction and outline.");
  }
  return <div className="po-stage">
    <div className="po-app" aria-label="Conversation with a presentation artifact">
      <header className="po-header"><div className="po-identity"><span className="po-avatar"><Sparkles /></span><div><strong>Account agent</strong><small>Renewal workspace</small></div></div><span className="po-status"><i /> Available</span></header>
      <div className="po-workspace" data-open={open}>
        <section className="po-chat" aria-label="Conversation">
          <div className="po-person"><span>You</span><p>Create a 10-slide presentation for Acme’s renewal.</p></div>
          <div className="po-agent-turn"><span className="po-agent-icon"><Sparkles /></span><div className="po-agent-content"><strong>Account agent</strong><p>I’ve created the first slide and an outline for the rest. Take a look before I create the remaining slides.</p>
            <button type="button" className="po-attachment" onClick={() => setOpen(!open)} aria-expanded={open}><span className="po-file-icon"><Presentation /></span><span><strong>Acme renewal presentation</strong><small>1 slide ready · 9 outlined</small></span><PanelRightOpen /></button>
            {!creating && <div className="po-actions"><button type="button" className="po-primary" onClick={createRemaining}>Create remaining slides</button><button type="button" onClick={() => feedbackRef.current?.focus()}>Request a change</button></div>}
            {notice && <p className="po-result" role="status">{notice}</p>}{(notice || revised || creating) && <button type="button" className="po-reset" onClick={reset}>Reset example</button>}
          </div></div>
          {sentFeedback && <div className="po-person po-followup"><span>You</span><p>{sentFeedback}</p></div>}
          <div className="po-composer"><label htmlFor="po-feedback" className="po-sr-only">Message account agent</label><textarea ref={feedbackRef} id="po-feedback" rows={2} value={feedback} onChange={e => setFeedback(e.target.value)} placeholder="Message the agent…" /><button type="button" className="po-send" onClick={revise} disabled={!feedback.trim()} aria-label="Send message"><ArrowUp /></button></div>
        </section>
        {open && <aside className="po-artifact" aria-label="Presentation artifact"><header className="po-artifact-header"><div><strong>Acme renewal presentation</strong><span>Draft · 1 of 10 slides ready</span></div><button type="button" className="po-close" onClick={() => setOpen(false)} aria-label="Close artifact and return to chat"><X /><span>Back to chat</span></button></header>
          <div className="po-artifact-body"><div className="po-slide-nav"><span>SLIDES</span><span>1 / 10</span></div><div className="po-slide"><div className="po-slide-brand"><span>A</span> ACME <span className="po-divider">/</span> RENEWAL BRIEF</div><div className="po-slide-content"><p className="po-eyebrow">ACCOUNT OVERVIEW</p><h3>{revised ? <>Two support issues<br />need attention</> : <>Usage is down<br />28% this quarter</>}</h3><p>{revised ? "The usage decline and unresolved cases should guide the renewal discussion." : "Two open support issues are also shaping the renewal conversation."}</p></div><div className="po-slide-footer"><span>ACCOUNT TEAM · DEC 2026</span><span>01</span></div></div>
            <div className="po-outline-head"><div><strong>Outline</strong><span>9 slides not yet created</span></div>{!editing && <button type="button" className="po-edit" onClick={() => setEditing(true)}>Edit outline</button>}</div>
            {editing ? <div className="po-outline-form"><label htmlFor="po-outline">Edit the outline</label><textarea id="po-outline" rows={5} value={draft} onChange={e => setDraft(e.target.value)} /><button type="button" onClick={saveOutline}>Save outline</button></div> : <div className="po-outline">{outline.split("\n").filter(line => line.trim()).map((line, i) => { const match = line.trim().match(/^(\d{2}(?:–\d{2})?)\s+(.+)$/); return <div key={i}><span>{match ? match[1] : "•"}</span><p>{match ? match[2] : line}</p></div>; })}</div>}
          </div>
        </aside>}
      </div>
    </div>
  </div>;
}
