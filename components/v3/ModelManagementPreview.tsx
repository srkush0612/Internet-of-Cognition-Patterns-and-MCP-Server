"use client";

import { useState } from "react";
import { ChevronDown, RotateCcw, Send, SlidersHorizontal } from "lucide-react";

const models = [
  { name: "GPT-6.2 Sol", provider: "OpenAI" },
  { name: "GPT-6.1 Terra", provider: "OpenAI" },
  { name: "Claude Sonnet 4", provider: "Anthropic" },
  { name: "Claude Opus 4", provider: "Anthropic" },
  { name: "Grok 4", provider: "xAI" },
];

const depths = ["Fast", "Medium", "Deep"];

export function ModelManagementPreview() {
  const [open, setOpen] = useState(false);
  const [model, setModel] = useState(models[0]);
  const [depth, setDepth] = useState(1);

  return (
    <div>
      <div className="v2-preview-channel-group"><span>Appears in</span><div className="v2-resp" data-tone="primary">Chat</div></div>
      <div className="model-management-stage">
        <div className="model-management-agent"><span className="model-management-agent-mark"><SlidersHorizontal size={15} /></span><div><strong>Research agent</strong><small>Model routing</small></div><span className="model-management-status">Ready</span></div>
        <div className="model-management-compose">
          {open && <section className="model-management-menu" aria-label="Select a model">
            <div className="model-management-menu-head"><strong>Choose a model</strong><span>For this prompt</span></div>
            <div className="model-management-list">
              {models.map((item) => <button key={item.name} type="button" className={item.name === model.name ? "is-selected" : ""} onClick={() => setModel(item)}><span>{item.name}<small>{item.provider}</small></span>{item.name === model.name && <span aria-label="Selected">✓</span>}</button>)}
            </div>
            <div className="model-management-depth"><div className="model-management-depth-head"><span><strong>{depths[depth]}</strong> reasoning</span><button type="button" aria-label="Reset reasoning depth" onClick={() => setDepth(1)}><RotateCcw size={14} /></button></div><input aria-label="Reasoning depth" type="range" min="0" max="2" step="1" value={depth} onChange={(event) => setDepth(Number(event.target.value))} /><div className="model-management-depth-labels"><span>Fast</span><span>Medium</span><span>Deep</span></div></div>
          </section>}
          <textarea aria-label="Prompt" defaultValue="Compare the renewal risks across these accounts" />
          <div className="model-management-toolbar"><button type="button" className="model-management-model-button" aria-expanded={open} onClick={() => setOpen((value) => !value)}><strong>{model.name}</strong><span>{depths[depth]}</span><ChevronDown size={14} /></button><button type="button" className="model-management-send" aria-label="Send prompt"><Send size={14} /></button></div>
        </div>
        <p className="model-management-caption">The agent recommends a model for the task. The person can change the provider or reasoning depth before sending.</p>
      </div>
    </div>
  );
}
