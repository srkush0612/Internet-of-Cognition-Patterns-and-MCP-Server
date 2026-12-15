"use client";

import { useRef, useState } from "react";
import { ArrowUp, Sparkles } from "lucide-react";

const initial = "Draft a follow-up to Acme about ";
const suggestion = "the 28% drop in usage and the two open support issues before renewal.";

export function AutocompletePreview() {
  const inputRef = useRef<HTMLSpanElement>(null);
  const [suggesting, setSuggesting] = useState(true);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState("");

  function accept() {
    const input = inputRef.current;
    if (!input) return;
    input.textContent = (input.textContent ?? "") + suggestion;
    setSuggesting(false);
    setMessage("Suggestion added. You can continue editing before sending.");
    input.focus();
    const selection = window.getSelection();
    if (selection) { const range = document.createRange(); range.selectNodeContents(input); range.collapse(false); selection.removeAllRanges(); selection.addRange(range); }
  }
  function dismiss() { setSuggesting(false); setMessage("Suggestion dismissed. Your request remains editable."); }
  function reset() { if (inputRef.current) inputRef.current.textContent = initial; setSuggesting(true); setMessage(""); setSent(""); }
  function send() {
    const value = inputRef.current?.textContent?.trim();
    if (!value) return;
    setSent(value);
    setSuggesting(false);
    setMessage("Sent in this preview. No agent is connected.");
  }

  return <div>
    <div className="v2-preview-channel-group"><span>Appears in</span><div className="v2-resp" data-tone="primary">Chat</div></div>
    <div className="autocomplete-stage"><div className="autocomplete-app" aria-label="Autocomplete in an account conversation">
      <header className="autocomplete-header"><div className="autocomplete-identity"><span className="autocomplete-mark"><Sparkles size={16} aria-hidden="true" /></span><div><strong>Account agent</strong><small>Customer workspace</small></div></div><span className="autocomplete-status"><i /> Available</span></header>
      <div className="autocomplete-content">
        <div className="autocomplete-turn"><span className="autocomplete-avatar"><Sparkles size={14} aria-hidden="true" /></span><div><strong>Account agent</strong><p>Acme’s usage fell 28% last quarter, and two support issues remain open ahead of renewal.</p></div></div>
        <div className="autocomplete-user"><span>You</span><p>Help me follow up on Acme’s renewal.</p></div>
        <div className="autocomplete-turn"><span className="autocomplete-avatar"><Sparkles size={14} aria-hidden="true" /></span><div><strong>Account agent</strong><p>I can help you follow up on those renewal risks.</p></div></div>
        {sent && <div className="autocomplete-user"><span>You</span><p>{sent}</p></div>}
        <div className="autocomplete-compose"><div className="autocomplete-label"><strong>Your request</strong><span>Draft</span></div><div className="autocomplete-entry"><div className="autocomplete-line"><span ref={inputRef} role="textbox" aria-label="Your request" aria-multiline="true" contentEditable suppressContentEditableWarning onInput={() => { if (suggesting) dismiss(); }} onKeyDown={(event) => { if (event.key === "Tab" && suggesting) { event.preventDefault(); accept(); } }}>{initial}</span>{suggesting && <span className="autocomplete-ghost" aria-hidden="true">{suggestion}</span>}</div>
          <div className="autocomplete-controls">{suggesting && <><span className="autocomplete-hint"><Sparkles size={12} aria-hidden="true" /> Suggested continuation</span><div className="autocomplete-actions"><button type="button" onClick={dismiss}>Dismiss</button><button type="button" className="autocomplete-accept" onClick={accept}>Accept <kbd>Tab</kbd></button></div></>}<button type="button" className="autocomplete-send" aria-label="Send request" onClick={send}><ArrowUp size={16} aria-hidden="true" /></button></div></div><p className="autocomplete-note" role="status">{message || "Review the suggestion before adding it to your request."}</p>{!suggesting && <button type="button" className="autocomplete-reset" onClick={reset}>Reset example</button>}</div>
      </div>
    </div></div>
  </div>;
}
