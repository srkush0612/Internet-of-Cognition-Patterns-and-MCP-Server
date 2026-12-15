"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, Check, FileText, Search, Sparkles } from "lucide-react";

/** A local simulation of results passing between agent actions. */
export function ChainedActionPreview() {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("Summarize the findings and recommend a next step.");
  const [editedDraft, setEditedDraft] = useState(draft);
  const [skipped, setSkipped] = useState(false);
  const [instruction, setInstruction] = useState("");
  const [direction, setDirection] = useState("");
  const [changedPath, setChangedPath] = useState(false);
  const [notice, setNotice] = useState("");

  function sendDirection() {
    const text = instruction.trim();
    if (!text) return;
    setDirection(text);
    setInstruction("");
    setNotice(`Direction recorded in this preview: ${text}`);
  }

  return (
    <div className="v3-authored-preview">
      <div className="v2-preview v2-preview--manifest v3-chain-stage">
        <div className="v3-chain-preview">
          <header className="v3-chain-header">
            <span className="v3-chain-avatar" aria-hidden="true"><Sparkles size={17} /></span>
            <div><strong>Account agent</strong><span>Acme renewal</span></div>
            <span className="v3-chain-live"><i aria-hidden="true" /> Working</span>
          </header>
          <div className="v3-chain-thread">
            <div className="v3-chain-request"><p>Prepare a renewal brief for Acme.</p></div>
            <div className="v3-chain-reply">
              <span className="v3-chain-avatar v3-chain-avatar--small" aria-hidden="true"><Sparkles size={14} /></span>
              <div className="v3-chain-reply-body">
                <p className="v3-chain-byline">Account agent</p>
                <p className="v3-chain-intro">I’ve pulled together Acme’s account history and I’m assessing the renewal risk. Here’s how that work connects to your brief.</p>
                <div className="v3-chain-workspace" aria-label="Connected actions">
                  <div className="v3-chain-workspace-header"><div><span className="v3-chain-kicker">RENEWAL BRIEF</span><strong>From evidence to recommendation</strong></div><span className="v3-chain-progress">Step 2 of 3</span></div>
                  <ol className="v3-chain-path">
                    <li className="v3-chain-path-item v3-chain-path-item--done">
                      <div className="v3-chain-node-head"><span className="v3-chain-node-icon"><Search size={16} aria-hidden="true" /></span><span className="v3-chain-node-state"><Check size={13} aria-hidden="true" /> Done</span></div>
                      <span className="v3-chain-node-label">01 · RESEARCH</span><h4>Gather account history</h4>
                      <p>Review the contract{changedPath ? " and support history." : ", support history, and product usage."}</p>
                      <div className="v3-chain-result"><span>FOUND</span><strong>{changedPath ? "2 open support issues" : "28% drop in usage"}</strong><p>{changedPath ? "Usage data is unavailable." : "Across the last quarter."}</p></div>
                    </li>
                    <li className="v3-chain-path-item v3-chain-path-item--active">
                      <span className="v3-chain-connector" aria-hidden="true"><ArrowRight size={15} /></span>
                      <div className="v3-chain-node-head"><span className="v3-chain-node-icon"><Sparkles size={16} aria-hidden="true" /></span><span className="v3-chain-node-state"><i aria-hidden="true" /> In progress</span></div>
                      <span className="v3-chain-node-label">02 · ANALYSIS</span><h4>Assess renewal risk</h4>
                      <p>{changedPath ? "Investigate the unresolved support issues as a renewal signal." : "Check whether falling usage puts the renewal at risk."}</p>
                      <div className="v3-chain-input"><span>USING THE RESULT</span><strong>{changedPath ? "Open support issues" : "Usage trend"}</strong></div>
                      {direction && <p className="v3-chain-direction-note">Your direction: {direction}</p>}
                    </li>
                    <li className="v3-chain-path-item v3-chain-path-item--next" data-skipped={skipped}>
                      <span className="v3-chain-connector" aria-hidden="true"><ArrowRight size={15} /></span>
                      <div className="v3-chain-node-head"><span className="v3-chain-node-icon"><FileText size={16} aria-hidden="true" /></span><span className="v3-chain-node-state">{skipped ? "Skipped" : "Up next"}</span></div>
                      <span className="v3-chain-node-label">03 · DELIVERABLE</span><h4>Draft the brief</h4>
                      <p>{draft}</p>
                      <div className="v3-chain-input"><span>WAITING FOR</span><strong>Risk assessment</strong></div>
                      <div className="v3-chain-actions"><button type="button" disabled={skipped} aria-expanded={editing} onClick={() => { setEditedDraft(draft); setEditing(!editing); }}>{editing ? "Close" : "Edit"}</button><button type="button" onClick={() => { setSkipped(!skipped); setEditing(false); setNotice(skipped ? "The agent will draft the brief after the risk assessment." : "The agent will stop after the risk assessment and will not draft the brief."); }}>{skipped ? "Restore" : "Skip"}</button></div>
                      {editing && <div className="v3-chain-editor"><label htmlFor="chain-draft-input">Adjust the upcoming action</label><textarea id="chain-draft-input" rows={2} value={editedDraft} onChange={(event) => setEditedDraft(event.target.value)} /><button type="button" onClick={() => { if (!editedDraft.trim()) return; setDraft(editedDraft.trim()); setEditing(false); setNotice("The updated instructions will be used when the brief is drafted."); }}>Save change</button></div>}
                    </li>
                  </ol>
                  <div className="v3-chain-footer"><span><ArrowDown size={14} aria-hidden="true" /> Each result guides the next action</span><span>1 completed · 1 in progress</span></div>
                </div>
                {changedPath && <div className="v3-chain-change" role="status"><strong>The path changed</strong><p>Usage data is unavailable, so I’m using support history to assess risk instead.</p></div>}
                {notice && <p className="v3-chain-notice" role="status">{notice}</p>}
                {!changedPath && <button type="button" className="v3-chain-simulate" onClick={() => { setChangedPath(true); setNotice(""); }}>See what happens if usage data is unavailable <ArrowRight size={14} aria-hidden="true" /></button>}
              </div>
            </div>
            <div className="v3-chain-composer"><label htmlFor="chain-direction">Redirect the agent</label><div><input id="chain-direction" placeholder="e.g. Focus on adoption risks" value={instruction} onChange={(event) => setInstruction(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") sendDirection(); }} /><button type="button" onClick={sendDirection}>Send</button></div></div>
          </div>
        </div>
      </div>
    </div>
  );
}
