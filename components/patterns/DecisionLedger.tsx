"use client";

import { useId, useState, type CSSProperties } from "react";
import {
  ATTRIBUTION_CHIP_HINT,
  ATTRIBUTION_LABEL,
  INITIAL_OPEN_RECORD,
  SEEDED_SEALED_RECORDS,
  SERVICE_NAME,
  type LedgerAttribution,
  type SealedLedgerRecord,
} from "@/lib/decision-ledger-data";
import {
  asDecisionLedger,
  decisionLedgerLiveRecord,
  hasUserScenario,
  type PatternLivePreviewInput,
} from "@/lib/pattern-live-preview";
import { PatternChangeShell } from "./PatternChangeShell";
import { PatternComponentCard } from "./PatternComponentCard";
import { LockIcon } from "./icons";

function ReasoningPanel({
  alternatives,
  inputs,
  panelId,
  labelledBy,
}: {
  alternatives: { text: string }[];
  inputs: string[];
  panelId: string;
  labelledBy: string;
}) {
  return (
    <div
      className="decision-ledger__reasoning"
      id={panelId}
      role="region"
      aria-labelledby={labelledBy}
    >
      <p className="decision-ledger__reasoning-label">Alternatives weighed</p>
      <ul className="decision-ledger__alt-list">
        {alternatives.map((alt) => (
          <li key={alt.text}>{alt.text}</li>
        ))}
      </ul>
      <p className="decision-ledger__reasoning-label">Inputs behind the choice</p>
      <ul className="decision-ledger__input-list">
        {inputs.map((input) => (
          <li key={input}>{input}</li>
        ))}
      </ul>
    </div>
  );
}

function AttributionChip({ attribution }: { attribution: LedgerAttribution }) {
  return (
    <span
      className={`decision-ledger__chip decision-ledger__chip--${attribution}`}
      title={ATTRIBUTION_CHIP_HINT[attribution]}
    >
      <span className="decision-ledger__chip-dot" aria-hidden />
      {ATTRIBUTION_LABEL[attribution]}
    </span>
  );
}

function ReasonBlock({
  kind,
  label,
  text,
}: {
  kind: "agent" | "operator" | "decline";
  label: string;
  text: string;
}) {
  return (
    <div className={`decision-ledger__reason-block decision-ledger__reason-block--${kind}`}>
      <div className="decision-ledger__reason-head">
        <span className={`decision-ledger__reason-marker decision-ledger__reason-marker--${kind}`} aria-hidden />
        <span className="decision-ledger__reason-label">{label}</span>
      </div>
      <p className="decision-ledger__reason-text">{text}</p>
    </div>
  );
}

function SealedRecordCard({
  record,
  recedeIndex,
  totalSealed,
}: {
  record: SealedLedgerRecord;
  recedeIndex: number;
  totalSealed: number;
}) {
  const [reasoningOpen, setReasoningOpen] = useState(false);
  const toggleId = useId();
  const panelId = useId();

  const recede =
    totalSealed <= 1
      ? 1
      : Math.max(0.62, 1 - recedeIndex * (0.38 / (totalSealed - 1)));

  const declined = record.attribution === "operator-declined";

  return (
    <article
      className={`decision-ledger__sealed${
        declined ? " decision-ledger__sealed--declined" : ""
      }`}
      style={{ "--ledger-recede": recede } as CSSProperties}
    >
      <header className="decision-ledger__sealed-head">
        <div className="decision-ledger__sealed-title">
          <h4
            className={`decision-ledger__action${
              declined ? " decision-ledger__action--declined" : ""
            }`}
          >
            {record.action}
          </h4>
          <span className="decision-ledger__ref">{record.changeRef}</span>
        </div>
        <AttributionChip attribution={record.attribution} />
      </header>

      <div className="decision-ledger__reasons">
        <ReasonBlock kind="agent" label="Agent reason" text={record.agentReason} />
        {record.operatorContext ? (
          <ReasonBlock
            kind="operator"
            label="Operator context"
            text={record.operatorContext}
          />
        ) : null}
        {record.declineReason ? (
          <ReasonBlock
            kind="decline"
            label="Reason for declining"
            text={record.declineReason}
          />
        ) : null}
      </div>

      <button
        type="button"
        className="decision-ledger__reasoning-toggle"
        id={toggleId}
        aria-expanded={reasoningOpen}
        aria-controls={panelId}
        onClick={() => setReasoningOpen((open) => !open)}
      >
        <span
          className={`decision-ledger__caret${
            reasoningOpen ? " decision-ledger__caret--open" : ""
          }`}
          aria-hidden
        />
        Why the agent chose this
        <span className="decision-ledger__reasoning-count">
          {record.alternatives.length} alternatives
        </span>
      </button>
      {reasoningOpen ? (
        <ReasoningPanel
          alternatives={record.alternatives}
          inputs={record.inputs}
          panelId={panelId}
          labelledBy={toggleId}
        />
      ) : null}

      <footer className="decision-ledger__sealed-footer">
        <span className="decision-ledger__policy-chip">{record.policyVersion}</span>
        <span className="decision-ledger__sealed-ago">Sealed {record.sealedAgo}</span>
      </footer>
    </article>
  );
}

function SealThreshold() {
  return (
    <div className="decision-ledger__threshold" role="separator">
      <span className="decision-ledger__threshold-label">Sealed. Read only.</span>
    </div>
  );
}

function ExportFooter() {
  return (
    <div className="decision-ledger__export">
      <button type="button" className="decision-ledger__export-btn">
        Export audit packet
      </button>
      <p className="decision-ledger__export-note">
        Export reads these records and never asks for a reason after the fact.
      </p>
    </div>
  );
}

function DecisionLedgerSpine({
  showExport = true,
  live,
}: {
  showExport?: boolean;
  live?: PatternLivePreviewInput;
}) {
  const workspace = live ? asDecisionLedger(live.workspace) : null;
  const liveRecord = workspace ? decisionLedgerLiveRecord(workspace) : null;
  const useLive = live ? hasUserScenario("decision-ledger", live.workspace) : false;
  const sealedRecords = useLive && liveRecord ? [liveRecord] : SEEDED_SEALED_RECORDS;

  return (
    <div className="decision-ledger">
      <div className="decision-ledger__spine" aria-hidden />
      <div className="decision-ledger__stack">
        {useLive && liveRecord ? (
          <div className="decision-ledger__threshold" role="separator">
            <span className="decision-ledger__threshold-label">Your scenario</span>
          </div>
        ) : (
          <SealThreshold />
        )}
        {sealedRecords.map((record, index) => (
          <SealedRecordCard
            key={record.id}
            record={record}
            recedeIndex={index}
            totalSealed={sealedRecords.length}
          />
        ))}
        {showExport ? <ExportFooter /> : null}
      </div>
    </div>
  );
}

function ProposedCommitsSpine() {
  const contextId = useId();
  const declineReasonId = useId();
  const [operatorContext, setOperatorContext] = useState("");
  const [declineReason, setDeclineReason] = useState("");
  const [sealedRecord, setSealedRecord] = useState<SealedLedgerRecord | null>(null);
  const [validationMessage, setValidationMessage] = useState("");

  function seal(outcome: "agent-decision" | "operator-added-context" | "operator-declined") {
    if (outcome === "operator-declined" && !declineReason.trim()) {
      setValidationMessage("Add a reason before declining this action.");
      return;
    }

    setValidationMessage("");
    setSealedRecord({
      id: "preview-decision",
      action: INITIAL_OPEN_RECORD.action,
      changeRef: INITIAL_OPEN_RECORD.changeRef,
      attribution: outcome,
      agentReason: INITIAL_OPEN_RECORD.agentReason,
      operatorContext: outcome === "operator-added-context" ? operatorContext.trim() : undefined,
      declineReason: outcome === "operator-declined" ? declineReason.trim() : undefined,
      alternatives: INITIAL_OPEN_RECORD.alternatives,
      inputs: INITIAL_OPEN_RECORD.inputs,
      policyVersion: INITIAL_OPEN_RECORD.policyVersion,
      sealedAgo: "just now",
    });
  }

  if (sealedRecord) {
    return (
      <div className="decision-ledger__stack" aria-live="polite">
        <div className="decision-ledger__threshold" role="separator">
          <span className="decision-ledger__threshold-label">
            {sealedRecord.attribution === "operator-declined" ? "Declined and sealed" : "Committed and sealed"}
          </span>
        </div>
        <SealedRecordCard record={sealedRecord} recedeIndex={0} totalSealed={1} />
        <p className="decision-ledger__preview-note">This preview records the choice locally; it does not execute the change.</p>
      </div>
    );
  }

  return (
    <div className="decision-ledger">
      <div className="decision-ledger__spine" aria-hidden />
      <div className="decision-ledger__stack">
        <article className="decision-ledger__open">
          <header className="decision-ledger__open-head">
            <span className="decision-ledger__status">Awaiting decision</span>
            <h4 className="decision-ledger__action">{INITIAL_OPEN_RECORD.action}</h4>
            <span className="decision-ledger__ref">{INITIAL_OPEN_RECORD.changeRef}</span>
          </header>

          <ReasonBlock kind="agent" label="Agent reason" text={INITIAL_OPEN_RECORD.agentReason} />

          <section className="decision-ledger__section">
            <h5 className="decision-ledger__section-label">Alternatives considered</h5>
            <ul className="decision-ledger__alt-list decision-ledger__alt-list--open">
              {INITIAL_OPEN_RECORD.alternatives.map((alternative) => (
                <li key={alternative.text}>{alternative.text}</li>
              ))}
            </ul>
          </section>

          <section className="decision-ledger__section">
            <h5 className="decision-ledger__section-label">Inputs behind the choice</h5>
            <ul className="decision-ledger__input-list">
              {INITIAL_OPEN_RECORD.inputs.map((input) => <li key={input}>{input}</li>)}
            </ul>
          </section>

          <label className="decision-ledger__field-label" htmlFor={contextId}>
            Your context <span className="decision-ledger__optional">(optional)</span>
          </label>
          <textarea
            className="decision-ledger__textarea"
            id={contextId}
            value={operatorContext}
            onChange={(event) => setOperatorContext(event.target.value)}
            placeholder="Add information the agent could not know…"
          />
          <p className="decision-ledger__field-note">The agent reason and your context are stored together.</p>

          <label className="decision-ledger__field-label" htmlFor={declineReasonId}>
            Reason for declining
          </label>
          <textarea
            className="decision-ledger__textarea"
            id={declineReasonId}
            value={declineReason}
            onChange={(event) => setDeclineReason(event.target.value)}
            placeholder="Explain why this action should not proceed…"
          />
          {validationMessage ? <p className="decision-ledger__validation" role="alert">{validationMessage}</p> : null}

          <footer className="decision-ledger__open-footer">
            <span className="decision-ledger__policy">{INITIAL_OPEN_RECORD.policyVersion}</span>
            <div className="decision-ledger__open-actions">
              <button type="button" className="decision-ledger__btn" onClick={() => seal("operator-declined")}>
                Decline
              </button>
              {operatorContext.trim() ? (
                <button type="button" className="decision-ledger__btn decision-ledger__btn--secondary" onClick={() => seal("operator-added-context")}>
                  Add context &amp; commit
                </button>
              ) : null}
              <button type="button" className="decision-ledger__btn decision-ledger__btn--primary" onClick={() => seal("agent-decision")}>
                Commit as written
              </button>
            </div>
          </footer>
        </article>
        <p className="decision-ledger__preview-note">Preview actions update this example only; they do not execute the change.</p>
      </div>
    </div>
  );
}

export function DecisionLedger({
  compact: _compact,
  live,
}: {
  compact?: boolean;
  live?: PatternLivePreviewInput;
}) {
  const contextLabel =
    live?.title?.trim() ||
    live?.context?.affectedServices?.trim() ||
    "Network ops · svc-payments";

  return (
    <div className="decision-ledger-wide">
      <PatternComponentCard
        patternKey="DecisionLedger"
        dotColor="#3b5ec6"
        title="Sealed decision records"
        contextLabel={contextLabel}
        icon={<LockIcon size={18} />}
        showLabelBar
        footerLeft={
          live && hasUserScenario("decision-ledger", live.workspace)
            ? "Your parameters · reference layout"
            : "Read only · commits done"
        }
        footerRight={`${live && hasUserScenario("decision-ledger", live.workspace) ? 1 : SEEDED_SEALED_RECORDS.length} sealed`}
      >
        <DecisionLedgerSpine showExport live={live} />
      </PatternComponentCard>
    </div>
  );
}

export function DecisionLedgerInContext({
  live,
}: {
  live?: PatternLivePreviewInput;
}) {
  const workspace = live ? asDecisionLedger(live.workspace) : null;
  const liveRecord =
    workspace && hasUserScenario("decision-ledger", live!.workspace)
      ? decisionLedgerLiveRecord(workspace)
      : null;
  const record = liveRecord ?? SEEDED_SEALED_RECORDS[0];
  const status = record.attribution === "operator-declined"
    ? "Declined · sealed"
    : "Committed · sealed";

  return (
    <PatternChangeShell
      changeRef={record.changeRef}
      service={SERVICE_NAME}
      title={record.action}
      status={status}
      stepLabel="Decision history"
    >
      <DecisionLedgerSpine showExport={false} live={live} />
    </PatternChangeShell>
  );
}

export function ProposedCommits({
  compact: _compact,
}: {
  compact?: boolean;
}) {
  return (
    <div className="decision-ledger-wide">
      <PatternComponentCard
        patternKey="ProposedCommits"
        title="Action awaiting decision"
        contextLabel="Network ops · svc-payments"
        icon={<LockIcon size={18} />}
        showLabelBar
        footerLeft="Preview · choices are local"
        footerRight="Awaiting decision"
      >
        <ProposedCommitsSpine />
      </PatternComponentCard>
    </div>
  );
}

export function ProposedCommitsInContext() {
  return (
    <PatternChangeShell
      changeRef={INITIAL_OPEN_RECORD.changeRef}
      service={SERVICE_NAME}
      title={INITIAL_OPEN_RECORD.action}
      status="Awaiting approval"
      stepLabel="Review proposed action"
    >
      <ProposedCommitsSpine />
    </PatternChangeShell>
  );
}

/** Registry alias: PATTERN_INBOX keys expect an *Inbox export name. */
export const DecisionLedgerInbox = DecisionLedgerInContext;
