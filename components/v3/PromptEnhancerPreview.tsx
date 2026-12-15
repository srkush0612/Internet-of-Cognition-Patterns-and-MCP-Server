"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, Sparkles } from "lucide-react";

const initialRequest = "Prepare an Acme renewal brief.";
const sampleRevision = "Prepare an Acme renewal brief covering recent usage trends, open support issues, and recommended next steps.";

export function PromptEnhancerPreview() {
  const [request, setRequest] = useState("");
  const [revision, setRevision] = useState(sampleRevision);
  const [proposalOpen, setProposalOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [edited, setEdited] = useState(false);
  const [sent, setSent] = useState("");
  const [notice, setNotice] = useState("");
  const [highlight, setHighlight] = useState<"improve" | "use" | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  function stopAnimation() { timers.current.forEach(clearTimeout); timers.current = []; setHighlight(null); }
  function replay() {
    stopAnimation(); setRequest(""); setRevision(sampleRevision); setProposalOpen(false); setEditing(false); setEdited(false); setSent("");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setRequest(sampleRevision); setNotice("Sample complete. The request is editable and has not been sent."); return; }
    setNotice("Playing a sample. Select a control to take over.");
    function later(action: () => void, delay: number) { timers.current.push(setTimeout(action, delay)); }
    Array.from(initialRequest).forEach((_, i) => later(() => setRequest(initialRequest.slice(0, i + 1)), i * 35));
    later(() => setHighlight("improve"), 1300);
    later(() => { setHighlight(null); setProposalOpen(true); }, 2100);
    later(() => setHighlight("use"), 3900);
    later(() => { setHighlight(null); setRequest(sampleRevision); setProposalOpen(false); setNotice("Revision added. It remains editable and has not been sent."); timers.current = []; }, 4700);
  }
  useEffect(() => { replay(); return () => { timers.current.forEach(clearTimeout); timers.current = []; }; }, []);
  function useRevision() { stopAnimation(); if (!revision.trim()) return; setRequest(revision.trim()); setProposalOpen(false); setEditing(false); setNotice("Revision added to your request. Review it before sending."); }
  function keepOriginal() { stopAnimation(); setProposalOpen(false); setEditing(false); setNotice("Original request kept. Review it before sending."); }
  function showSample() { stopAnimation(); if (request.trim() !== initialRequest) { setNotice("This preview only improves the sample request. Replay the example to try it."); return; } setRevision(sampleRevision); setEdited(false); setEditing(false); setProposalOpen(true); setNotice(""); }
  function send() { stopAnimation(); const value = request.trim(); if (!value) { setNotice("Enter a request before sending."); return; } setSent(value); setProposalOpen(false); setEditing(false); setNotice("Request sent in this preview. No agent is connected."); }

  return <div>
    <div className="v2-preview-channel-group"><span>Appears in</span><div className="v2-resp" data-tone="primary">Chat</div></div>
    <div className="prompt-enhancer-stage"><div className="prompt-enhancer-app" aria-label="Prompt enhancement in a conversation">
      <header className="prompt-enhancer-header"><div className="prompt-enhancer-identity"><span className="prompt-enhancer-avatar"><Sparkles size={16} aria-hidden="true" /></span><div><strong>Account agent</strong><small>Renewal workspace</small></div></div><span className="prompt-enhancer-status"><i /> Available</span></header>
      <div className="prompt-enhancer-main">
        <div className="prompt-enhancer-welcome"><span className="prompt-enhancer-welcome-icon"><Sparkles size={18} aria-hidden="true" /></span><div><h3>Prepare a request</h3><p>Write your request, then review an improved version before sending.</p></div></div>
        {sent && <div className="prompt-enhancer-sent"><span>You</span><p>{sent}</p></div>}
        <div className="prompt-enhancer-compose"><div className="prompt-enhancer-entry"><div className="prompt-enhancer-label"><label htmlFor="prompt-enhancer-request">Your request</label><span>Not sent</span></div><textarea id="prompt-enhancer-request" rows={2} value={request} onChange={(event) => { stopAnimation(); setRequest(event.target.value); if (proposalOpen) { setProposalOpen(false); setEditing(false); setNotice("Request changed. The previous suggestion was cleared."); } }} />
        {proposalOpen && <section className="prompt-enhancer-proposal" aria-label="Suggested request revision"><div className="prompt-enhancer-proposal-top"><span className="prompt-enhancer-proposal-icon"><Sparkles size={14} aria-hidden="true" /></span><div><strong>Suggested revision</strong><small>Review before replacing your request</small></div></div><div className="prompt-enhancer-revision">{editing ? <><label className="prompt-enhancer-sr" htmlFor="prompt-enhancer-revision">Edit suggested revision</label><textarea id="prompt-enhancer-revision" rows={3} value={revision} onChange={(event) => { setRevision(event.target.value); setEdited(true); }} /></> : <p>{revision}</p>}</div>
          {!edited && <div className="prompt-enhancer-additions"><span>Added details</span><p>Usage trends · Support issues · Next steps</p></div>}
          <div className="prompt-enhancer-actions"><button type="button" className="prompt-enhancer-primary" data-demo-active={highlight === "use"} onClick={useRevision} disabled={!revision.trim()}>Use revision</button><button type="button" onClick={() => { stopAnimation(); setEditing(!editing); }}>{editing ? "Done" : "Edit"}</button><button type="button" className="prompt-enhancer-ghost" onClick={keepOriginal}>Keep original</button></div>
        </section>}
        <div className="prompt-enhancer-entry-actions">{!proposalOpen && <button type="button" className="prompt-enhancer-improve" data-demo-active={highlight === "improve"} onClick={showSample}><Sparkles size={14} aria-hidden="true" /> Improve request</button>}<span className="prompt-enhancer-footer-note">{proposalOpen ? "Your draft stays unchanged until you choose." : "Review your request before sending."}</span><button type="button" className="prompt-enhancer-send" onClick={send}>Send <ArrowUp size={14} aria-hidden="true" /></button></div></div>
        <p className="prompt-enhancer-note" role="status">{notice || "The request will only be sent when you select Send."}</p><button type="button" className="prompt-enhancer-reset" onClick={replay}>Replay</button></div>
      </div>
    </div></div>
  </div>;
}
