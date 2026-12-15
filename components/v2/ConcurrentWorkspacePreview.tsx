"use client";

import { useState } from "react";
import { ArrowUp, FileText, RotateCcw, Sparkles } from "lucide-react";

type Intent = "feedback" | "override" | "unrelated";
const choices: { id: Intent; label: string; reply: string; outcome: string }[] = [
  { id: "feedback", label: "Use as feedback", reply: "Use my edit to revise the plan.", outcome: "I’ll revise the plan to schedule the restart after peak traffic." },
  { id: "override", label: "This is an override", reply: "Keep my edit as the final direction.", outcome: "I’ll keep your timing as the final direction and continue the remaining sections." },
  { id: "unrelated", label: "Unrelated edit", reply: "That edit isn’t direction for your current work.", outcome: "I’ll leave it in place and continue the original draft." },
];

export function ConcurrentWorkspacePreview() {
  const [choice, setChoice] = useState<Intent | null>(null);
  const [draft, setDraft] = useState("");
  const [custom, setCustom] = useState("");
  const selected = choices.find((item) => item.id === choice);
  function sendCustom() { if (!draft.trim()) return; setCustom(draft.trim()); setDraft(""); setChoice(null); }
  return <div className="cwa-stage"><div className="cwa-app"><header className="cwa-header"><div className="cwa-doc-icon"><FileText size={16}/></div><div><strong>Restart plan</strong><small>INC-2231 · Shared document</small></div><span className="cwa-live"><i/> Live collaboration</span></header><div className="cwa-workspace"><article className="cwa-document"><div className="cwa-document-top"><span>WORKING DRAFT</span><span>Updated just now</span></div><h3>Payments service recovery</h3><p className="cwa-intro">A controlled restart can restore connections while the team prepares a permanent fix.</p><h4>Proposed action</h4><div className="cwa-edit"><span className="cwa-edit-label">Your edit</span><p>Restart payments-svc after peak traffic.</p></div><p className="cwa-previous">Previously: Restart payments-svc at 03:20 UTC.</p><h4>Monitoring</h4><p>Watch checkout errors and connection health during the restart.</p><div className="cwa-writing"><span><Sparkles size={13}/></span> Reliability agent is drafting the impact assessment</div></article><aside className="cwa-panel"><div className="cwa-agent"><span><Sparkles size={15}/></span><div><strong>Reliability agent</strong><small>Working alongside you</small></div></div><div className="cwa-conversation"><div className="cwa-agent-turn"><span className="cwa-chat-avatar"><Sparkles size={13}/></span><div><strong>Reliability agent</strong><div className="cwa-quote"><small>YOUR EDIT</small><span>Restart payments-svc after peak traffic.</span></div><p>I noticed you changed the restart time. Should I use this to revise the plan?</p></div></div>{!selected && !custom ? <div className="cwa-replies" aria-label="Suggested replies">{choices.map((item)=><button type="button" key={item.id} onClick={()=>setChoice(item.id)}>{item.label}</button>)}</div> : <><div className="cwa-user-turn"><small>You</small><p>{selected?.reply ?? custom}</p></div><div className="cwa-agent-turn"><span className="cwa-chat-avatar"><Sparkles size={13}/></span><div><strong>Reliability agent</strong><p>{selected?.outcome ?? "Thanks. I’ve noted your direction for review in this example."}</p></div></div><button type="button" className="cwa-reset" onClick={()=>{setChoice(null);setCustom("");setDraft("")}}><RotateCcw size={13}/> Try another reply</button></>}</div><form className="cwa-composer" onSubmit={(event)=>{event.preventDefault();sendCustom()}}><label htmlFor="cwa-message" className="cwa-sr">Message the reliability agent</label><input id="cwa-message" value={draft} onChange={(event)=>setDraft(event.target.value)} placeholder="Message the agent…"/><button type="submit" aria-label="Send message" disabled={!draft.trim()}><ArrowUp size={15}/></button></form><p className="cwa-demo-note">Example replies are simulated.</p></aside></div></div></div>;
}
