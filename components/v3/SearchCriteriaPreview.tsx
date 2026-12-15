"use client";

import { useState } from "react";
import { Sparkles, X } from "lucide-react";

const accounts = [
  { name: "Acme", segment: "Enterprise", renewal: "Dec 18", risk: true, quarter: true },
  { name: "Northstar", segment: "Growth", renewal: "Dec 29", risk: true, quarter: true },
  { name: "Lumen", segment: "Enterprise", renewal: "Dec 21", risk: false, quarter: true },
  { name: "Harbor", segment: "Growth", renewal: "Feb 12", risk: true, quarter: false },
];

export function SearchCriteriaPreview() {
  const [risk, setRisk] = useState(true);
  const [quarter, setQuarter] = useState(true);
  const results = accounts.filter((account) => (!risk || account.risk) && (!quarter || account.quarter));

  return <div>
    <div className="v2-preview-channel-group"><span>Appears in</span><div className="v2-resp" data-tone="primary">Chat</div></div>
    <div className="search-criteria-stage"><div className="search-criteria-app" aria-label="Search criteria review in a conversation">
      <header className="search-criteria-header"><div className="search-criteria-brand"><span className="search-criteria-mark"><Sparkles size={16} aria-hidden="true" /></span><div><strong>Account agent</strong><small>Customer portfolio</small></div></div><span className="search-criteria-status"><i /> Available</span></header>
      <div className="search-criteria-main">
        <div className="search-criteria-user"><span>You</span><p>Show renewals at risk this quarter.</p></div>
        <section className="search-criteria-interpretation" aria-label="Interpreted search criteria"><div className="search-criteria-intro"><span className="search-criteria-agent"><Sparkles size={15} aria-hidden="true" /></span><div><strong>Account agent</strong><p>Here’s how I interpreted your request.</p></div></div>
          <div className="search-criteria-filters"><div className="search-criteria-filter-head"><span>Applied criteria</span>{(risk || quarter) && <button type="button" onClick={() => { setRisk(false); setQuarter(false); }}>Clear all</button>}</div><div className="search-criteria-chips">
            {risk && <button type="button" onClick={() => setRisk(false)} aria-label="Remove risk: at risk filter"><span>Risk</span><strong>At risk</strong><X size={12} aria-hidden="true" /></button>}
            {quarter && <button type="button" onClick={() => setQuarter(false)} aria-label="Remove renewal: this quarter filter"><span>Renewal</span><strong>This quarter</strong><X size={12} aria-hidden="true" /></button>}
          </div><p>{risk || quarter ? "Remove a criterion to update the results." : "All criteria removed. Showing every account."}</p></div>
        <div className="search-criteria-results" aria-label="Search results"><div className="search-criteria-results-heading"><div><h4>Accounts</h4><p aria-live="polite">{results.length} matching {results.length === 1 ? "account" : "accounts"}</p></div>{(!risk || !quarter) && <button type="button" onClick={() => { setRisk(true); setQuarter(true); }}>Restore criteria</button>}</div>
          <div className="search-criteria-table"><div className="search-criteria-table-head"><span>Account</span><span>Renewal</span><span>Risk</span></div>{results.map((account) => <div className="search-criteria-record" key={account.name}><div><span className="search-criteria-logo">{account.name[0]}</span><span><strong>{account.name}</strong><small>{account.segment}</small></span></div><span>{account.renewal}</span><span><span className="search-criteria-risk" data-risk={account.risk}>{account.risk ? "At risk" : "On track"}</span></span></div>)}</div>
        </div></section>
      </div>
    </div></div>
  </div>;
}
