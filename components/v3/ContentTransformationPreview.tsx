"use client";

import { useState } from "react";
import { ArrowRight, ArrowUp, Check, FileText, Presentation, Sparkles } from "lucide-react";

const initialTitle = "Acme renewal: focus on adoption and support";
const shorterTitle = "Acme renewal priorities";

export function ContentTransformationPreview() {
  const [title, setTitle] = useState(initialTitle);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");
  function send() {
    if (!/short|concise/i.test(message)) { setNotice("In this example, try asking to make the slide title shorter."); return; }
    setTitle(shorterTitle); setMessage(""); setNotice("Slide title shortened. The source analysis is unchanged.");
  }
  return <div className="po-stage ct-preview"><div className="ct-workspace-app" aria-label="Content transformation workspace">
    <header className="ct-workspace-header"><div className="ct-workspace-brand"><span className="ct-workspace-avatar"><Sparkles size={17} /></span><div><strong>Account workspace</strong><small>Acme renewal</small></div></div><span className="ct-draft-status"><Check size={13} /> Draft ready</span></header>
    <div className="ct-instruction"><span className="ct-instruction-label">You asked</span><p>Turn the renewal analysis into a presentation slide.</p><span className="ct-agent-credit"><Sparkles size={13} /> Account agent</span></div>
    <div className="ct-compare">
      <section className="ct-pane ct-source-pane" aria-labelledby="ct-source-title"><div className="ct-pane-header"><div><span className="ct-pane-icon"><FileText size={16} /></span><div><strong id="ct-source-title">Renewal analysis</strong><small>Source document</small></div></div><span>Original</span></div>
        <article className="ct-source-paper"><span className="ct-kicker">ACCOUNT ANALYSIS</span><h3>Acme renewal</h3><p className="ct-lede">Account health and priorities for the upcoming renewal.</p><h4>Adoption</h4><p>Workspace usage fell <strong>28%</strong> this quarter. The team should review adoption with Acme before discussing renewal options.</p><h4>Support</h4><p>Two support cases remain open and may affect the renewal conversation.</p><div className="ct-source-recommendation"><strong>Recommendation</strong><p>Resolve the open cases and review adoption with Acme’s team.</p></div></article>
      </section>
      <div className="ct-direction" aria-hidden="true"><span><ArrowRight size={16} /></span></div>
      <section className="ct-pane ct-output-pane" aria-labelledby="ct-result-title"><div className="ct-pane-header"><div><span className="ct-pane-icon ct-icon-primary"><Presentation size={16} /></span><div><strong id="ct-result-title">Renewal presentation</strong><small>Generated from renewal analysis</small></div></div><span>Draft · 1 slide</span></div>
        <div className="ct-slide-area"><div className="ct-slide"><div className="ct-slide-top"><span className="ct-slide-logo">A</span><strong>ACME</strong><span className="ct-slide-divider">/</span><span>RENEWAL REVIEW</span></div><div className="ct-slide-main"><span className="ct-slide-kicker">ACCOUNT HEALTH</span>{editing ? <><label htmlFor="ct-slide-title" className="ct-sr">Edit slide title</label><textarea id="ct-slide-title" value={title} onChange={e => setTitle(e.target.value)} rows={2} /></> : <h3>{title}</h3>}<div className="ct-slide-data"><div className="ct-metric"><strong>28<span>%</span></strong><p>decline in usage<br />this quarter</p></div><div className="ct-metric"><strong>2</strong><p>open support<br />cases</p></div></div><div className="ct-slide-callout"><span>NEXT STEP</span><p>Resolve support cases and review adoption with Acme’s team.</p></div></div><div className="ct-slide-footer"><span>ACCOUNT TEAM</span><span>01</span></div></div>
          <div className="ct-output-actions"><span><FileText size={14} /> Based on Renewal analysis</span><button type="button" onClick={() => setEditing(!editing)}>{editing ? "Done editing" : "Edit slide title"}</button></div>
        </div>
      </section>
    </div>
    <div className="ct-chat-footer"><div className="ct-chat-avatar"><Sparkles size={14} /></div><div className="ct-chat-content"><p>I turned the analysis into a slide. You can edit the title or ask for a change.</p>{notice && <p className="ct-notice" role="status">{notice}</p>}<div className="ct-composer"><label htmlFor="ct-feedback" className="ct-sr">Message account agent</label><textarea id="ct-feedback" rows={1} value={message} onChange={e => setMessage(e.target.value)} placeholder="Message the agent…" /><button type="button" onClick={send} disabled={!message.trim()} aria-label="Send message"><ArrowUp size={16} /></button></div></div></div>
  </div></div>;
}
