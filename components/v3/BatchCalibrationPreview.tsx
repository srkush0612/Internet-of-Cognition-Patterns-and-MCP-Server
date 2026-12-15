"use client";

import { useState, type FormEvent } from "react";
import { ArrowLeft, ListFilter, ListOrdered, Ticket } from "lucide-react";

const urgentRule = "Use Urgent when essential work is blocked and there’s no viable workaround.";
const choices = {
  High: {
    label: "Mark as High",
    description: "Keep the issue in the priority queue.",
    rule: "Use High when essential work is affected but a viable workaround exists.",
  },
  "Needs review": {
    label: "Flag for review",
    description: "Have a person check whether the workaround is sufficient.",
    rule: "Flag tickets for review when essential work is affected and a workaround is available.",
  },
} as const;
type Priority = keyof typeof choices;

const pendingAccounts = ["Acme", "Bayside", "Cedar Labs", "Fieldwork", "Northstar", "Pineworks", "Westbridge"];
const pendingSubjects = [
  "Scheduled report didn’t arrive",
  "New team member can’t sign in",
  "Invoice download returns an error",
  "Dashboard shows outdated figures",
  "Notification settings aren’t saving",
  "Workspace invitation link expired",
  "Bulk upload stopped partway through",
];
const pendingTickets = pendingSubjects.flatMap((title, subjectIndex) =>
  pendingAccounts.map((account, accountIndex) => ({
    id: 4813 + subjectIndex * pendingAccounts.length + accountIndex,
    title,
    account,
    priority: "Unassigned",
  })),
);
const pendingCount = pendingTickets.length;


function AgentReply({ children }: { children: React.ReactNode }) {
  return (
    <div className="bc-reply">
      <span className="bc-avatar"><ListFilter size={15} aria-hidden="true" /></span>
      <div><strong>Triage agent</strong>{children}</div>
    </div>
  );
}

export function BatchCalibrationPreview() {
  const [priority, setPriority] = useState<Priority | null>(null);
  const [rules, setRules] = useState<string[]>([]);
  const [draft, setDraft] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [panel, setPanel] = useState<"chat" | "sample" | "queue">("chat");
  const showQueue = panel === "queue";

  function choose(next: Priority) {
    setPriority(next);
    setRules([urgentRule, choices[next].rule]);
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = (draft ?? "").split("\n").map(rule => rule.trim()).filter(Boolean);
    if (!next.length) return;
    setRules(next);
    setDraft(null);
  }

  return (
    <div className="bc-stage">
      <div className="bc-app" data-sample-open={panel !== "chat"} aria-label="Support triage workspace">
        <header className="bc-header">
          <span className="bc-avatar"><ListFilter size={17} aria-hidden="true" /></span>
          <div><strong>Triage agent</strong><small>Support queue</small></div>
          <span className="bc-count">1 of 50 reviewed</span>
        </header>
        <div className="bc-workspace">
          <section className="bc-thread" aria-label="Conversation">
            <AgentReply>
              <p>There are 50 tickets in today’s queue. I can prioritize them. I reviewed one ticket to check how you’d like me to handle cases like this.</p>
              <p>Acme’s scheduled export failed, but the team delivered the report using a manual workaround. How should I prioritize tickets with a workaround?</p>
              <button type="button" className="bc-mobile" onClick={() => setPanel("sample")}><Ticket size={15} aria-hidden="true" /> View sample ticket</button>
              {!priority && (
                <fieldset className="bc-options">
                  <legend>When a workaround exists</legend>
                  {(Object.keys(choices) as Priority[]).map(option => (
                    <button key={option} type="button" onClick={() => choose(option)}>
                      <strong>{choices[option].label}</strong>
                      <small>{choices[option].description}</small>
                    </button>
                  ))}
                </fieldset>
              )}
            </AgentReply>
            {priority && (
              <AgentReply>
                <p>I updated the sample to <strong>{priority}</strong>. Here’s how I’ll prioritize the other 49 tickets.</p>
                <div className="bc-rules">
                  <strong>Instructions for the remaining 49 tickets</strong>
                  {draft !== null ? (
                    <form onSubmit={save}>
                      <label htmlFor="bc-rules-input">One instruction per line</label>
                      <textarea id="bc-rules-input" autoFocus rows={4} value={draft} onChange={event => setDraft(event.target.value)} />
                      <button type="submit" disabled={!draft.trim()}>Save instructions</button>
                    </form>
                  ) : (
                    <>
                      <ul>{rules.map((rule, index) => <li key={index}>{rule}</li>)}</ul>
                      {!confirmed && (
                        <div className="bc-actions">
                          <button type="button" onClick={() => setDraft(rules.join("\n"))}>Edit instructions</button>
                          <button type="button" className="bc-link" onClick={() => setPanel("queue")}>View {pendingCount} pending tickets</button>
                          <button type="button" className="bc-primary" onClick={() => setConfirmed(true)}>Triage remaining 49 tickets</button>
                        </div>
                      )}
                    </>
                  )}
                  <div role="status">{confirmed && "Preview: the agent would triage the other 49 tickets using these instructions."}</div>
                </div>
              </AgentReply>
            )}
          </section>
          <aside className="bc-viewer" aria-label={showQueue ? "Pending support tickets" : "Sample support ticket"}>
            <header className="bc-viewer-head">
              {showQueue ? <ListOrdered size={16} aria-hidden="true" /> : <Ticket size={16} aria-hidden="true" />}
              <div>
                <strong>{showQueue ? `${pendingCount} pending tickets` : "Ticket #4812"}</strong>
                <small>{showQueue ? "Batch scope" : priority ? "Calibrated sample" : "Sample triage"}</small>
              </div>
              {showQueue && (
                <button type="button" className="bc-link" onClick={() => setPanel("sample")}>
                  <ArrowLeft size={14} aria-hidden="true" /> Back to sample
                </button>
              )}
              <button type="button" className="bc-mobile" onClick={() => setPanel("chat")}>
                <ArrowLeft size={14} aria-hidden="true" /> Back to chat
              </button>
            </header>
            {showQueue ? (
              <div className="bc-queue" role="region" aria-label="Pending ticket list" tabIndex={0}>
                <table>
                  <thead><tr><th scope="col">Ticket</th><th scope="col">Account</th><th scope="col">Priority</th></tr></thead>
                  <tbody>
                    {pendingTickets.map(ticket => (
                      <tr key={ticket.id}>
                        <th scope="row">{ticket.title}<small>#{ticket.id}</small></th>
                        <td>{ticket.account}</td>
                        <td>{ticket.priority}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <article className="bc-paper">
                <dl><div><dt>Account</dt><dd>Acme</dd></div><div><dt>Priority</dt><dd aria-live="polite">{priority ?? "Awaiting decision"}</dd></div></dl>
                <h3>Scheduled export fails</h3>
                <p>“The scheduled export failed again. We pulled the data manually this morning so we could still deliver the report.”</p>
                <p>The failure disrupts weekly reporting. A manual export is available.</p>
              </article>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
