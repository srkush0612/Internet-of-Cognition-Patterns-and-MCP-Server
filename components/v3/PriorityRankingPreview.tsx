"use client";
import { useState } from "react";
import { ArrowDown, ArrowUp, ListOrdered, RotateCcw, Sparkles } from "lucide-react";

const initial = [
  { id: "build", title: "Fix the broken build", reason: "Blocks the checkout release", detail: "Release blocked" },
  { id: "cert", title: "Renew the certificate", reason: "Expires in 3 days", detail: "Due in 3 days" },
  { id: "docs", title: "Update deployment docs", reason: "Due this week, no blockers", detail: "Due this week" },
];

export function PriorityRankingPreview() {
  const [tasks, setTasks] = useState(initial);
  const [changed, setChanged] = useState(false);
  function move(index: number, delta: number) { const target = index + delta; if (target < 0 || target >= tasks.length) return; const next = [...tasks]; [next[index], next[target]] = [next[target], next[index]]; setTasks(next); setChanged(true); }
  return <div><div className="v2-preview-channel-group"><span>Appears in</span><div className="v2-resp" data-tone="primary">Shared task view</div></div><div className="pr-stage"><div className="pr-workspace"><header><span className="pr-icon"><ListOrdered size={16} /></span><div><strong>Work queue</strong><small>Release operations</small></div><span className="pr-count">3 pending</span></header><div className="pr-body"><div className="pr-intro"><span className="pr-agent"><Sparkles size={15} /></span><div><strong>{changed ? "Queue updated" : "Recommended order"}</strong><p>{changed ? "Your order is in effect for this queue." : "I prioritized the release blocker first, then the approaching certificate expiry."}</p><details className="pr-why"><summary>{changed ? "Why the agent’s original order?" : "Why this order?"}</summary><p>The broken build came first because it blocks the release. The certificate was next because it expires in three days. Documentation is due this week but does not block other work.</p></details></div></div><div className="pr-next"><span>NEXT UP</span><strong>{tasks[0].title}</strong><small>{changed ? "Chosen by you" : "Recommended by the agent"}</small></div><div className="pr-list-head"><strong>Pending tasks</strong><span>Change order using arrows</span></div><ol className="pr-list">{tasks.map((task,index)=><li key={task.id}><span className="pr-number">{String(index+1).padStart(2,"0")}</span><div className="pr-task"><strong>{task.title}</strong><small>{task.reason}</small></div><span className="pr-detail">{task.detail}</span><div className="pr-arrows"><button type="button" aria-label={`Move ${task.title} up`} disabled={index===0} onClick={()=>move(index,-1)}><ArrowUp size={14}/></button><button type="button" aria-label={`Move ${task.title} down`} disabled={index===tasks.length-1} onClick={()=>move(index,1)}><ArrowDown size={14}/></button></div></li>)}</ol><div className="pr-footer"><span>{changed ? "Your changes apply to this queue." : "The order can change as priorities or task status change."}</span>{changed && <button type="button" onClick={()=>{setTasks(initial);setChanged(false)}}><RotateCcw size={13}/> Restore recommendation</button>}</div></div></div></div></div>;
}
