"use client";

import { useState } from "react";
import { ArrowUp, Check, Mail, RefreshCw, Sparkles } from "lucide-react";

const choices = [
  { title: "Adoption first", detail: "Focus on helping the team get more value", subject: "Getting more from your Acme workspace", body: "Hi Maya,\n\nAs we look toward your renewal, I’d love to understand how the team is using the workspace and where we can make it more useful.\n\nCould we set up a short call to review adoption and your priorities?\n\nBest,\nJordan", short: "Hi Maya,\n\nCould we meet to discuss your team’s workspace usage and priorities before the renewal?\n\nBest,\nJordan" },
  { title: "Support first", detail: "Lead with resolving the open issues", subject: "Following up on your open support issues", body: "Hi Maya,\n\nBefore we discuss your renewal, I want to make sure we address the two support issues your team raised.\n\nCould we connect this week to review their status and agree on next steps?\n\nBest,\nJordan", short: "Hi Maya,\n\nCould we meet this week to review your two open support issues before the renewal?\n\nBest,\nJordan" },
  { title: "Renewal planning", detail: "Start with the upcoming decision", subject: "Planning for your renewal", body: "Hi Maya,\n\nWith your renewal approaching, I’d like to discuss what your team needs in the coming year.\n\nWould you have time to review your goals and the options together?\n\nBest,\nJordan", short: "Hi Maya,\n\nCould we meet to discuss your team’s goals and renewal options?\n\nBest,\nJordan" },
];

export function VariationsPreview() {
  const [generated, setGenerated] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [drafts, setDrafts] = useState(choices.map(c => c.body));
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");
  const [sentMessage, setSentMessage] = useState("");
  function updateDraft(value: string) { if (selected !== null) setDrafts(current => current.map((draft, i) => i === selected ? value : draft)); }
  function send() {
    if (selected === null) { setNotice("Choose a draft first, then try asking to make it shorter."); return; }
    if (!/short|concise/i.test(message)) { setNotice("This example can demonstrate a request to make the selected draft shorter."); return; }
    setSentMessage(message.trim()); updateDraft(choices[selected].short); setMessage(""); setNotice("I shortened the selected draft. You can edit it below.");
  }
  return <div className="variations-stage"><div className="variations-app">
    <header className="variations-header"><span className="variations-avatar"><Sparkles size={17} /></span><div><strong>Account agent</strong><small>Renewal workspace</small></div><span className="variations-online"><i /> Available</span></header>
    <div className="variations-chat">
      <div className="variations-user"><span>You</span><p>Draft an email to Acme before their renewal.</p></div>
      <div className="variations-reply"><span className="variations-agent"><Sparkles size={14} /></span><div className="variations-reply-body"><strong>Account agent</strong><p>There are two ways we could frame this. One starts with adoption, the other with the open support issues.</p>
        <div className="variations-section-head"><span>RENEWAL EMAILS</span><span>{generated ? "3 alternatives" : "2 alternatives"}</span></div>
        <div className="variations-grid">{choices.slice(0, generated ? 3 : 2).map((choice, i) => <article className="variations-card" key={choice.title} data-selected={selected === i}>
          <div className="variations-card-top"><div><h3>{choice.title}</h3><p>{choice.detail}</p></div>{selected === i && <span className="variations-check" aria-label="Selected"><Check size={13} /></span>}</div>
          <div className="variations-email"><div><Mail size={14} /><span>Subject</span><strong>{choice.subject}</strong></div><p>{choice.body}</p></div>
          <button type="button" aria-pressed={selected === i} onClick={() => { setSelected(i); setNotice(""); }}>{selected === i ? "Selected for editing" : "Choose this draft"}</button>
        </article>)}</div>
        <button type="button" className="variations-generate" onClick={() => setGenerated(true)} disabled={generated}><RefreshCw size={14} /> {generated ? "Another version added" : "Generate another"}</button>
        {selected !== null && <div className="variations-draft"><div className="variations-draft-heading"><div><strong>Selected draft</strong><span>{choices[selected].title} · Not sent</span></div><span className="variations-edit-label">Editable</span></div><div className="variations-subject"><span>Subject</span><strong>{choices[selected].subject}</strong></div><label className="variations-sr" htmlFor="variation-draft">Edit selected email</label><textarea id="variation-draft" rows={7} value={drafts[selected]} onChange={e => updateDraft(e.target.value)} /></div>}
        {sentMessage && <div className="variations-user variations-followup"><span>You</span><p>{sentMessage}</p></div>}
        {notice && <p className="variations-notice" role="status">{notice}</p>}
      </div></div>
      <div className="variations-composer"><label className="variations-sr" htmlFor="variation-message">Message account agent</label><textarea id="variation-message" rows={2} value={message} onChange={e => setMessage(e.target.value)} placeholder="Message the agent…" /><button type="button" onClick={send} disabled={!message.trim()} aria-label="Send message"><ArrowUp size={16} /></button></div>
    </div>
  </div></div>;
}
