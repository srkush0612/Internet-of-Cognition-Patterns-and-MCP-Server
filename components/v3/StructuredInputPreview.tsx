"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, FileText, Sparkles } from "lucide-react";

type Presentation = "fields" | "sentence" | "questionnaire";

/** Three ways to assemble the same request, with a local review and send step. */
export function StructuredInputPreview() {
  const [presentation, setPresentation] = useState<Presentation>("questionnaire");
  const [step, setStep] = useState(0);
  const [account, setAccount] = useState("Acme");
  const [audience, setAudience] = useState("Account team");
  const [period, setPeriod] = useState("Last 90 days");
  const [notes, setNotes] = useState("");
  const [reviewing, setReviewing] = useState(false);
  const [sent, setSent] = useState("");
  const request = `Prepare a renewal brief for ${account.trim()} for the ${audience.trim()}, using the ${period.toLowerCase()}.${notes.trim() ? ` Additional context: ${notes.trim()}` : ""}`;
  const ready = Boolean(account.trim() && audience.trim() && period);
  function update(change: () => void) { change(); setReviewing(false); setSent(""); }
  function review() { if (ready) { setReviewing(true); setSent(""); } }

  return (
    <div className="v3-authored-preview">
      <div className="v2-preview v2-preview--manifest v3-structured-stage">
        <div className="v3-structured-preview">
          <header className="v3-structured-header"><span className="v3-structured-avatar" aria-hidden="true"><Sparkles size={16} /></span><div><strong>Account agent</strong><span>Renewal workspace</span></div><span className="v3-structured-ready">Available</span></header>
          <div className="v3-structured-views" role="group" aria-label="Choose how to provide the details"><span>Try another format</span><button type="button" aria-pressed={presentation === "fields"} onClick={() => setPresentation("fields")}>All fields at once</button><button type="button" aria-pressed={presentation === "sentence"} onClick={() => setPresentation("sentence")}>Fill in a sentence</button><button type="button" aria-pressed={presentation === "questionnaire"} onClick={() => setPresentation("questionnaire")}>One question at a time</button></div>
          <div className="v3-structured-thread">
            <div className="v3-structured-intro"><span className="v3-structured-avatar v3-structured-avatar--small" aria-hidden="true"><Sparkles size={14} /></span><div><strong>Account agent</strong><p>I can summarize account activity to help your team prepare for renewal. First, a few details so I can tailor the brief.</p></div></div>
            {presentation !== "questionnaire" ? <div className="v3-structured-card">
              <div className="v3-structured-card-head"><span className="v3-structured-icon" aria-hidden="true"><FileText size={17} /></span><div><span className="v3-structured-card-kicker">REQUEST DETAILS</span><h3>Prepare a renewal brief</h3><p>Summarize account activity for the renewal team.</p></div></div>
              {presentation === "fields" ? <div className="v3-structured-fields">
                <label><span className="v3-structured-label-row"><strong>Account</strong><small>Required</small></span><input value={account} onChange={(event) => update(() => setAccount(event.target.value))} placeholder="Account name" /><span className="v3-structured-hint">Selects the account history to summarize.</span></label>
                <label><span className="v3-structured-label-row"><strong>Audience</strong><small>Required</small></span><input value={audience} onChange={(event) => update(() => setAudience(event.target.value))} placeholder="Who is this for?" /><span className="v3-structured-hint">Shapes the brief’s level of detail and recommendations.</span></label>
                <label><span className="v3-structured-label-row"><strong>Time period</strong><small>Required</small></span><span className="v3-structured-select"><select value={period} onChange={(event) => update(() => setPeriod(event.target.value))}><option>Last 30 days</option><option>Last 90 days</option><option>Last 12 months</option></select><ChevronDown size={16} aria-hidden="true" /></span><span className="v3-structured-hint">Limits the activity included in the brief.</span></label>
              </div> : <div className="v3-structured-sentence-area"><div className="v3-structured-sentence-title"><strong>Complete the request</strong><span>All three details are required</span></div><div className="v3-structured-sentence"><span>Prepare a renewal brief for</span><input aria-label="Account" value={account} onChange={(event) => update(() => setAccount(event.target.value))} placeholder="Account name" /><span>for the</span><input aria-label="Audience" value={audience} onChange={(event) => update(() => setAudience(event.target.value))} placeholder="Audience" /><span>using the</span><span className="v3-structured-select v3-structured-select--inline"><select aria-label="Time period" value={period} onChange={(event) => update(() => setPeriod(event.target.value))}><option>Last 30 days</option><option>Last 90 days</option><option>Last 12 months</option></select><ChevronDown size={16} aria-hidden="true" /></span></div></div>}
              <label className="v3-structured-notes"><span className="v3-structured-label-row"><strong>Additional context</strong><small>Optional</small></span><textarea rows={2} value={notes} onChange={(event) => update(() => setNotes(event.target.value))} placeholder="For example, focus on adoption trends" /></label>
              <div className="v3-structured-card-footer"><span>{ready ? "Ready to review" : "Complete the required details"}</span><button type="button" disabled={!ready} onClick={review}>Review request <ArrowRight size={14} aria-hidden="true" /></button></div>
            </div> : <div className="v3-structured-questionnaire">
              <div className="v3-question-head"><div><span>REQUEST DETAILS</span><h3>Prepare a renewal brief</h3></div><span className="v3-question-count">{reviewing ? "Review" : `${step + 1} of 4`}</span></div>
              <ol className="v3-question-steps" aria-label="Request progress">{["Account", "Audience", "Period", "Context", "Review"].map((label, index) => {
                const current = reviewing ? index === 4 : index === step;
                const complete = reviewing ? index < 4 : index < step;
                return <li key={label} data-state={current ? "current" : complete ? "complete" : "upcoming"} aria-current={current ? "step" : undefined}><span>{complete ? <Check size={12} aria-hidden="true" /> : index + 1}</span><b>{label}</b></li>;
              })}</ol>
              <div className="v3-question-body">
                {step === 0 && <fieldset className="v3-question-content"><legend><span className="v3-question-eyebrow">ACCOUNT <span>Required</span></span><strong>Which account should I look into?</strong></legend><p>This selects the account history to summarize.</p><div className="v3-question-options">{["Acme", "Globex"].map((option) => <label key={option} data-selected={account === option}><input type="radio" name="brief-account" checked={account === option} onChange={() => update(() => setAccount(option))} /><span><strong>{option}</strong><small>{option === "Acme" ? "Use its account record and renewal history" : "Use its account record and recent activity"}</small></span><Check size={15} aria-hidden="true" /></label>)}<label className="v3-question-custom">Another account<input aria-label="Another account" value={["Acme", "Globex"].includes(account) ? "" : account} onChange={(event) => update(() => setAccount(event.target.value))} placeholder="Enter an account name" /></label></div></fieldset>}
                {step === 1 && <fieldset className="v3-question-content"><legend><span className="v3-question-eyebrow">AUDIENCE <span>Required</span></span><strong>Who will read the brief?</strong></legend><p>Choose one or write a different audience.</p><div className="v3-question-options">{["Account team", "Leadership", "Customer success"].map((option) => <label key={option} data-selected={audience === option}><input type="radio" name="brief-audience" checked={audience === option} onChange={() => update(() => setAudience(option))} /><span><strong>{option}</strong><small>{option === "Account team" ? "A practical view for the team managing the renewal" : option === "Leadership" ? "A concise view for decision makers" : "A view focused on the customer relationship"}</small></span><Check size={15} aria-hidden="true" /></label>)}<label className="v3-question-custom">Another audience<input aria-label="Another audience" value={["Account team", "Leadership", "Customer success"].includes(audience) ? "" : audience} onChange={(event) => update(() => setAudience(event.target.value))} placeholder="Enter an audience" /></label></div></fieldset>}
                {step === 2 && <fieldset className="v3-question-content"><legend><span className="v3-question-eyebrow">TIME PERIOD <span>Required</span></span><strong>How far back should I look?</strong></legend><p>This sets how much recent activity appears in the brief.</p><div className="v3-question-options">{["Last 30 days", "Last 90 days", "Last 12 months"].map((option) => <label key={option} data-selected={period === option}><input type="radio" name="brief-period" checked={period === option} onChange={() => update(() => setPeriod(option))} /><span><strong>{option}</strong><small>{option === "Last 30 days" ? "Focus on recent signals" : option === "Last 90 days" ? "Balance recent activity and trends" : "Include longer-term patterns"}</small></span><Check size={15} aria-hidden="true" /></label>)}</div></fieldset>}
                {step === 3 && <div className="v3-question-content"><span className="v3-question-eyebrow">ADDITIONAL CONTEXT <span>Optional</span></span><h4>Anything else to focus on?</h4><p>Add a note or leave this blank.</p><label className="v3-question-text">Your note<textarea rows={3} value={notes} onChange={(event) => update(() => setNotes(event.target.value))} placeholder="For example, focus on adoption trends" /></label></div>}
              </div>
              <div className="v3-question-footer">{step > 0 ? <button type="button" className="v3-question-back" onClick={() => setStep(step - 1)}><ArrowLeft size={14} aria-hidden="true" /> Back</button> : <span>Answers are editable before sending</span>}{step < 3 ? <button type="button" className="v3-question-next" disabled={(step === 0 && !account.trim()) || (step === 1 && !audience.trim()) || (step === 2 && !period)} onClick={() => setStep(step + 1)}>Continue <ArrowRight size={14} aria-hidden="true" /></button> : <button type="button" className="v3-question-next" disabled={!ready} onClick={review}>Review request <ArrowRight size={14} aria-hidden="true" /></button>}</div>
            </div>}
            {reviewing && <div className="v3-structured-review" aria-live="polite"><span>REVIEW YOUR REQUEST</span><p>{request}</p><div><button type="button" onClick={() => setReviewing(false)}>Edit details</button><button type="button" onClick={() => { setSent(request); setReviewing(false); }}>Send request</button><small>Demo only — nothing is sent.</small></div></div>}
            {sent && <div className="v3-structured-sent" role="status"><span>You</span><p>{sent}</p></div>}
          </div>
        </div>
      </div>
    </div>
  );
}
