import type { PatternPrinciples } from "@/lib/v2/principles";
import type { Level } from "@/lib/v2/types";

/** Detail mappings for source entries that remain active in the v3 library. */
export type SourcePatternMapping = {
  primary: Level;
  dimensions: Partial<Record<Level, string>>;
  spec: string;
  interactionSteps: [{ title: string; description: string }, { title: string; description: string }, { title: string; description: string }];
  agentAction: string;
  receiverAction: string;
  principles: PatternPrinciples;
};

export const SOURCE_PATTERN_MAPPINGS = {
  "nx-disclosure": {
    primary: "L1",
    dimensions: {
      L1: "The person sees a clear AI label beside the agent or generated content.",
      L3: "The person can identify the agent's contribution while reviewing work from several agents.",
      L4: "Teams can distinguish agent-generated material across shared work and handoffs.",
    },
    spec: "When an AI-generated response or action appears, the agent declares its origin to the person reading it in a single-agent setup, through chat, and expects them to assess that origin before relying on it.",
    interactionSteps: [
      { title: "Identify generated content", description: "Mark the agent or output as AI-generated where the person encounters it." },
      { title: "Keep attribution nearby", description: "Place the label beside the agent, response, or generated asset." },
      { title: "Carry the source forward", description: "Keep attribution with the content when it is shared or exported." },
    ],
    agentAction: "The agent labels itself or its generated output at the point where the person encounters it, and keeps the attribution with the output when it is shared.",
    receiverAction: "Recognize that the content is AI-generated and decide whether to inspect or verify it before use.",
    principles: {
      primary: { id: "clarity", why: "A nearby label makes the source of an answer or action clear." },
      secondary: { id: "traceability", why: "Attribution stays attached to generated material as it is reviewed or shared." },
    },
  },
  "nx-consent": {
    primary: "L1",
    dimensions: {
      L1: "The person chooses whether the agent may use their data for the stated purpose.",
      L3: "The person reviews a data-use request while agents work across connected services.",
      L4: "People or teams can review the data-use choice that governs shared work.",
    },
    spec: "When a person first signs up, connects a service, or data-use terms change, the agent requests consent from that person in a single-agent setup, through chat, and expects them to allow or decline the stated use.",
    interactionSteps: [
      { title: "Explain the data use", description: "State what data will be used, why it is needed, and link to the full policy." },
      { title: "Offer a clear choice", description: "Present allow and decline options with equal prominence." },
      { title: "Apply the decision", description: "Proceed only within the chosen scope and ask again if the terms change." },
    ],
    agentAction: "The agent states what data will be used and why, offers equally clear allow and decline choices, and waits for the person's decision.",
    receiverAction: "Allow or decline the stated use, review the linked policy, or revisit the choice when the terms change.",
    principles: {
      primary: { id: "control", why: "The person chooses whether their data may be used for the stated purpose." },
      secondary: { id: "clarity", why: "The request explains the data use before asking for a decision." },
    },
  },
  "nx-caveat": {
    primary: "L1",
    dimensions: {
      L1: "The person sees a calm reminder near the prompt or output they are evaluating.",
      L3: "The person sees the limitation near an agent result before acting on it.",
      L4: "Teams retain the limitation when an output is shared for action or review.",
    },
    spec: "When a person enters a request or receives an output they may act on, the agent declares a relevant limitation to that person in a single-agent setup, through chat, and expects them to account for it before acting.",
    interactionSteps: [
      { title: "Identify the relevant limitation", description: "Choose the caveat that applies to the request or output." },
      { title: "Place it beside the work", description: "Show a calm reminder near the input or consequential output." },
      { title: "Keep it in view when needed", description: "Repeat the reminder near output that will be sent, published, or deployed." },
    ],
    agentAction: "The agent places a concise, calm reminder beside the input or consequential output without interrupting the task.",
    receiverAction: "Read the limitation and verify important information before sending, publishing, deploying, or otherwise acting on it.",
    principles: {
      primary: { id: "clarity", why: "A nearby reminder makes a relevant limitation visible when it matters." },
    },
  },
  "nx-disclaimer": {
    primary: "L1",
    dimensions: {
      L1: "The person can review the agent's capabilities and limits before choosing a task.",
      L3: "The person can assess whether an agent's stated scope fits the work underway.",
    },
    spec: "When a person first enters an AI experience or asks about its scope, the agent declares its capabilities and limits to that person in a single-agent setup, through chat, and expects them to assess whether it fits their task.",
    interactionSteps: [
      { title: "State the capability", description: "Briefly explain what the assistant can help with." },
      { title: "Make limits clear", description: "Name important boundaries and when information may be out of date." },
      { title: "Offer more context", description: "Link to details so the person can decide whether the feature fits." },
    ],
    agentAction: "The agent briefly states what it can do, where its limits are, and when its information may be out of date.",
    receiverAction: "Decide whether the feature fits the task, ask for more information, or choose another way to proceed.",
    principles: {
      primary: { id: "clarity", why: "A concise scope statement helps the person assess the agent's limits." },
      secondary: { id: "control", why: "The person can choose whether to proceed based on the stated scope." },
    },
  },
  "nx-proactive-suggestions": {
    primary: "L1",
    dimensions: {
      L1: "The person receives one relevant next step in the current task context.",
      L3: "The person reviews an agent's suggested action in a multi-agent workflow.",
      L4: "Teams can review a timely suggestion before coordinating a shared next step.",
    },
    spec: "When the agent detects a specific risk, anomaly, opportunity, or overdue action, it proposes a next step to the person operating it in a single-agent setup, through chat, and expects them to act on the suggestion or dismiss it.",
    interactionSteps: [
      { title: "Detect a useful moment", description: "Wait for a specific risk, anomaly, opportunity, or overdue action." },
      { title: "Offer one next step", description: "Lead with the finding and provide a clear action with an easy dismissal." },
      { title: "Respect the response", description: "Continue only when chosen and avoid repeating a dismissed suggestion." },
    ],
    agentAction: "The agent leads with the finding, offers one relevant next action, and avoids repeating a suggestion the person dismissed.",
    receiverAction: "Choose the offered action, ask for more context, or dismiss the suggestion.",
    principles: {
      primary: { id: "control", why: "The suggestion is optional and leaves the next action to the person." },
      secondary: { id: "clarity", why: "The finding and proposed next step are stated together." },
    },
  },
  "nx-structured-input": {
    primary: "L1",
    dimensions: {
      L1: "The person supplies and reviews the task details before the agent begins.",
      L3: "The person provides details that a coordinating agent passes to the team doing the work.",
    },
    spec: "When a task needs identifiable details before work can begin, the agent requests them from the person in a single-agent setup, through chat, and expects them to provide and review the request details.",
    interactionSteps: [
      { title: "Gather required details", description: "Ask for the account, audience, time period, or other inputs the task needs." },
      { title: "Assemble the request", description: "Show the supplied details in the requested structure and identify missing fields." },
      { title: "Review and submit", description: "Let the person edit the assembled request before sending it to the agent." },
    ],
    agentAction: "The agent gathers required details in labeled fields, a fill-in sentence, or guided questions, then assembles the request for review.",
    receiverAction: "Provide, edit, or review the requested details before submitting the assembled request.",
    principles: {
      primary: { id: "control", why: "The person supplies and reviews task details before they are sent to the agent." },
      secondary: { id: "clarity", why: "Labels and required-field cues make missing information easy to spot." },
    },
  },
  "nx-suggestions": {
    primary: "L1",
    dimensions: {
      L1: "The person chooses, edits, or ignores a prompt or action in the conversation.",
      L3: "The person can choose a suggestion based on work coordinated across agents.",
    },
    spec: "When a person starts a conversation, reviews an answer, or selects supporting content, the agent proposes a relevant prompt or action to that person in a single-agent setup, through chat, and expects them to choose, edit, or ignore it.",
    interactionSteps: [
      { title: "Read the current context", description: "Identify whether the person is starting, reviewing an answer, or working with a selection." },
      { title: "Offer relevant choices", description: "Show a small set of prompts or actions and make any immediate action clear." },
      { title: "Keep the person in control", description: "Let them choose, edit before sending, ignore the options, or enter a free-form request." },
    ],
    agentAction: "The agent offers a small set of relevant prompts or actions while keeping free-form input available.",
    receiverAction: "Choose a suggestion, edit its request before sending, ignore it, or enter a different request.",
    principles: {
      primary: { id: "control", why: "Suggestions remain optional and the person can edit a request before sending." },
      secondary: { id: "clarity", why: "Relevant next actions are visible without hiding free-form input." },
    },
  },
  "nx-connectors": {
    primary: "L1",
    dimensions: {
      L1: "The person connects a service and sets which data the agent may access.",
      L3: "The person scopes connected services used by several agents in a workflow.",
      L4: "Teams can see the shared connection status and the scope available to their agents.",
    },
    spec: "When a person connects a service or requests information stored there, the agent declares its connection and access scope to that person in a single-agent setup, through the settings panel, and expects them to set or change the scope.",
    interactionSteps: [
      { title: "Show connection status", description: "List connected services and whether each connection is ready." },
      { title: "Set the access scope", description: "Let the person choose which folders, channels, or data the agent can read." },
      { title: "Update as access changes", description: "Refresh the status and scope when the connection or permissions change." },
    ],
    agentAction: "The agent shows connection status and lets the person set the permitted service, folders, or channels it can access.",
    receiverAction: "Connect or disconnect a service, inspect its status, and narrow or change the data scope.",
    principles: {
      primary: { id: "control", why: "The person chooses which connected data the agent may access." },
      secondary: { id: "clarity", why: "Connection status and scope are visible before the agent relies on the service." },
    },
  },
  "nx-mcp-connectors": {
    primary: "L1",
    dimensions: {
      L1: "The person reviews an external tool action and its parameters before approving it.",
      L3: "The person approves or edits a proposed tool action in a multi-agent task.",
      L4: "Teams can review a consequential tool action before it affects shared systems.",
    },
    spec: "When a task requires an external tool action, the agent proposes it to the person operating it in a single-agent setup, through chat, and expects them to approve, edit, or block the action.",
    interactionSteps: [
      { title: "Preview the tool action", description: "Show the tool, parameters, and expected effect before execution." },
      { title: "Wait for a decision", description: "Keep the action pending while the person reviews it." },
      { title: "Apply the decision", description: "Run the approved action, or apply the person's edits or block." },
    ],
    agentAction: "The agent previews the tool, parameters, and expected effect, then waits for approval before running the action.",
    receiverAction: "Approve the proposed action, edit its parameters, or block it before execution.",
    principles: {
      primary: { id: "control", why: "The tool action waits for a person's approval and can be edited or blocked." },
      secondary: { id: "clarity", why: "The tool, parameters, and expected effect are shown before execution." },
    },
  },
  "nx-transcript": {
    primary: "L1",
    dimensions: {
      L1: "The person reviews, searches, or extracts commitments from a session record.",
      L3: "The person reviews a transcript that includes contributions from several agents.",
      L4: "Participants use speaker labels and timestamps to revisit a shared conversation.",
    },
    spec: "When a multi-speaker session ends or a long conversation needs review, the agent signals the session record to the person reviewing it in a single-agent setup, through a shared UI, and expects them to inspect, search, or extract commitments.",
    interactionSteps: [
      { title: "Capture the conversation", description: "Collect the spoken or written contributions from the session." },
      { title: "Attribute each entry", description: "Present messages in order with a speaker label and timestamp." },
      { title: "Support later review", description: "Let the person revisit or search the record and extract commitments." },
    ],
    agentAction: "The agent presents the conversation in a readable sequence with speaker labels and timestamps.",
    receiverAction: "Review or search the transcript and extract the statements or commitments relevant to the task.",
    principles: {
      primary: { id: "traceability", why: "Speaker labels and timestamps keep each statement connected to its source in the session." },
      secondary: { id: "clarity", why: "A readable transcript helps people scan and revisit what was said." },
    },
  },
  "nx-processing-steps": {
    primary: "L1",
    dimensions: {
      L1: "The person sees which stage is complete, active, or still ahead.",
      L2: "Peer agents can inspect the current stage while coordinating the work.",
      L3: "The person monitors progress across agents and can respond to a delay.",
    },
    spec: "When work takes longer than ten seconds or spans multiple operations, the agent signals its current stage to the person monitoring it in a single-agent setup, through chat, and expects them to monitor progress or step in.",
    interactionSteps: [
      { title: "Name meaningful stages", description: "Break the work into short steps that help explain progress." },
      { title: "Mark the current state", description: "Show which steps are complete, active, or still ahead." },
      { title: "Update as work changes", description: "Refresh the active stage and surface meaningful delays." },
    ],
    agentAction: "The agent names the meaningful stages, marks completed and active work, and updates the display as progress changes.",
    receiverAction: "Monitor the current stage, wait for the next update, or step in when progress stalls or needs direction.",
    principles: {
      primary: { id: "clarity", why: "Named stages make progress and delays easier to understand." },
      secondary: { id: "control", why: "A visible status gives the person a cue for when to intervene." },
    },
  },
  "nx-action-plan": {
    primary: "L1",
    dimensions: {
      L1: "The person reviews the intended actions before the agent begins them.",
      L3: "The person reviews a plan assembled by several agents before execution.",
      L4: "Teams can coordinate around a plan before consequential work starts.",
    },
    spec: "When a multi-step task is ready to begin, the agent proposes a plan to the person operating it in a single-agent setup, through chat, and expects them to approve, edit, or stop it before execution.",
    interactionSteps: [
      { title: "Draft the plan", description: "List the intended actions in short, ordered steps." },
      { title: "Highlight consequential work", description: "Make high-impact actions easy to notice before they run." },
      { title: "Wait for direction", description: "Let the person approve, edit, or stop the plan before execution." },
    ],
    agentAction: "The agent lists concise steps, puts consequential actions first, and waits for the person's decision rather than running the plan automatically.",
    receiverAction: "Approve the plan, edit its steps, or stop the task before execution begins.",
    principles: {
      primary: { id: "control", why: "The person can approve, edit, or stop the intended work before it begins." },
      secondary: { id: "clarity", why: "Short ordered steps make the intended actions visible." },
    },
  },
  "nx-draft-mode": {
    primary: "L1",
    dimensions: {
      L1: "The person reviews a lower-fidelity draft before requesting final output.",
      L3: "The person and agent refine a draft while a team of agents contributes.",
      L4: "People and agents review the shared draft before final publication or rendering.",
    },
    spec: "When a generation is expected to take substantial time or compute, the agent proposes a draft to the person creating it in a single-agent setup, through a shared UI, and expects them to review it or direct the final version.",
    interactionSteps: [
      { title: "Create a draft", description: "Generate a lower-fidelity version before investing in the full output." },
      { title: "Mark its status", description: "Keep the draft visibly distinct from a finished result." },
      { title: "Refine or finalize", description: "Let the person review or edit it before explicitly requesting the final output." },
    ],
    agentAction: "The agent starts with a clearly marked draft and keeps final generation behind an explicit action.",
    receiverAction: "Review or edit the draft, request another direction, or explicitly start the final generation.",
    principles: {
      primary: { id: "collaboration", why: "The person and agent can refine the direction together before finalizing." },
      secondary: { id: "control", why: "The draft remains distinct until the person requests the final output." },
    },
  },
  "nx-inline-action": {
    primary: "L1",
    dimensions: {
      L1: "The person chooses an action attached to the selected passage or content.",
      L3: "The person selects a local action while agents collaborate on the surrounding artifact.",
    },
    spec: "When a person selects content or signals an edit request, the agent proposes relevant actions to that person in a single-agent setup, through a shared UI, and expects them to choose an action or dismiss it.",
    interactionSteps: [
      { title: "Recognize the local context", description: "Use the selected passage or edit cue to identify relevant actions." },
      { title: "Show nearby actions", description: "Offer up to four short, clear choices beside the content." },
      { title: "Apply or dismiss", description: "Run a chosen action or close the menu without changing the content." },
    ],
    agentAction: "The agent offers a short list of relevant actions beside the content without changing it merely because the menu appeared.",
    receiverAction: "Choose an action, dismiss the menu, or keep editing the content directly.",
    principles: {
      primary: { id: "control", why: "The person chooses whether an attached action runs and can dismiss it without changing the content." },
      secondary: { id: "collaboration", why: "Actions stay beside the specific content under discussion." },
    },
  },
  "nx-shared-vision": {
    primary: "L3",
    dimensions: {
      L3: "One person follows and validates live agent edits on a shared artifact.",
      L4: "Several people and agents review changes and discussion on the same canvas.",
    },
    spec: "When an agent edits a shared artifact, it coordinates with the person working alongside it in a multi-agent system with one person in the loop, through a shared UI, and expects them to review or change the live work.",
    interactionSteps: [
      { title: "Keep the work together", description: "Show the conversation beside the shared canvas or artifact." },
      { title: "Signal agent edits", description: "Use a live cursor or diff so the person can follow changes as they happen." },
      { title: "Review in place", description: "Let the person inspect and edit the artifact directly while work continues." },
    ],
    agentAction: "The agent keeps the artifact and discussion visible together and signals its edits with a live cursor or diff.",
    receiverAction: "Follow the live changes, validate them, or edit the shared artifact directly.",
    principles: {
      primary: { id: "collaboration", why: "The person and agents work around one shared artifact with discussion in view." },
      secondary: { id: "traceability", why: "Live cursors or diffs show where the agent is changing the artifact." },
    },
  },
  "nx-restructure": {
    primary: "L1",
    dimensions: {
      L1: "The person reviews a proposed outline before the agent rewrites the content.",
      L3: "The person reviews a proposed structure informed by work from several agents.",
    },
    spec: "When a document's logic is unclear or a new structure is requested, the agent proposes an outline to the person in a single-agent setup, through chat, and expects them to approve or edit it before rewriting.",
    interactionSteps: [
      { title: "Preview the new structure", description: "Show the proposed outline or named framework before rewriting." },
      { title: "Let the person adjust it", description: "Support approval, manual reordering, or a different structure preset." },
      { title: "Rewrite after review", description: "Apply the approved structure while preserving the content's meaning." },
    ],
    agentAction: "The agent previews a new outline or offers a named structure before rewriting the existing content.",
    receiverAction: "Approve the outline, edit the order, or choose a different structure before the rewrite.",
    principles: {
      primary: { id: "control", why: "The person reviews or changes the proposed outline before the content is rewritten." },
      secondary: { id: "recovery", why: "A preview lets the person correct a structure before it replaces the current draft." },
    },
  },
  "nx-footprints": {
    primary: "L1",
    dimensions: {
      L1: "The person reviews the actions, tools, and changes made during the session.",
      L2: "Peer agents can inspect the recorded actions before relying on the result.",
      L3: "The person can review actions taken across agents in one workflow.",
      L4: "Teams can trace an agent's actions and outcomes across a shared session.",
    },
    spec: "When an agent takes an action with side effects, it signals the action record to the person reviewing its work in a single-agent setup, through a shared record, and expects them to inspect the history or follow up on an error.",
    interactionSteps: [
      { title: "Record each action", description: "Capture a timestamped entry for meaningful actions and tool calls." },
      { title: "Include useful details", description: "Show what changed or was sent, the outcome, and any errors." },
      { title: "Review or export", description: "Let the person inspect entries, follow up on problems, or export the history." },
    ],
    agentAction: "The agent records timestamped actions, tool calls, outcomes, and relevant details so the session can be reconstructed.",
    receiverAction: "Inspect an action or tool call, follow up on an error, or export the record for review.",
    principles: {
      primary: { id: "traceability", why: "A timestamped action history helps people reconstruct what happened and follow up." },
    },
  },
  "nx-controls": {
    primary: "L1",
    dimensions: {
      L1: "The person can stop or pause the work while the agent is acting.",
      L3: "The person can interrupt a long task performed by a team of agents.",
      L4: "Teams can identify who may pause or stop work that affects shared systems.",
    },
    spec: "When generation or a long-running task is in progress, the agent signals its active state to the person operating it in a single-agent setup, through chat, and expects them to stop or pause the work if conditions change.",
    interactionSteps: [
      { title: "Show controls while work runs", description: "Keep Stop visible during generation and long-running actions." },
      { title: "Pause when needed", description: "Offer Pause and Resume for work that can safely retain its progress." },
      { title: "Reflect the result", description: "Update the status when work stops, pauses, or resumes." },
    ],
    agentAction: "The agent keeps Stop available during work and offers Pause or Resume for longer tasks.",
    receiverAction: "Stop the work, pause and resume it, or use the control to interrupt an action that needs review.",
    principles: {
      primary: { id: "control", why: "The person has a direct way to interrupt work while it is in progress." },
      secondary: { id: "recovery", why: "Pausing or stopping limits the impact when conditions change." },
    },
  },
  "nx-chained-action": {
    primary: "L1",
    dimensions: {
      L1: "The person follows connected actions and can steer an upcoming step.",
      L2: "Peer agents can see the outcome that informs the next action in the chain.",
      L3: "The person can redirect a multi-agent sequence before a consequential step.",
    },
    spec: "When a request needs connected actions whose outcomes inform later steps, the agent signals its action sequence to the person operating it in a single-agent setup, through chat, and expects them to inspect, adjust, skip, or redirect an upcoming action.",
    interactionSteps: [
      { title: "Show connected actions", description: "List each action and the outcome passed forward to the next step." },
      { title: "Explain a changed path", description: "Describe when an outcome changes the planned sequence." },
      { title: "Steer what comes next", description: "Let the person inspect, adjust, skip, or redirect an upcoming action." },
    ],
    agentAction: "The agent shows each action, its status, and the outcome passed to the next action, explaining when that outcome changes the planned path.",
    receiverAction: "Inspect the sequence, adjust or skip an upcoming action, or redirect the agent before a consequential action proceeds.",
    principles: {
      primary: { id: "clarity", why: "The sequence shows how each outcome informs the next action." },
      secondary: { id: "control", why: "The person can still change direction before upcoming work proceeds." },
    },
  },
  "nx-cost-estimates": {
    primary: "L1",
    dimensions: {
      L1: "The person sees the estimated cost before starting a metered or expensive run.",
      L3: "The person can review the estimate for a task executed by several agents.",
    },
    spec: "When a person prepares a metered or expensive run, the agent declares an estimate to that person in a single-agent setup, through chat, and expects them to adjust the request or decide whether to start.",
    interactionSteps: [
      { title: "Estimate before the run", description: "Show the likely time or token cost beside the start action." },
      { title: "Refresh as the request changes", description: "Update the estimate when the prompt or batch size changes." },
      { title: "Let the person decide", description: "Link to pricing context and leave the start decision with the person." },
    ],
    agentAction: "The agent estimates time or token cost near the start action and updates the estimate as the request changes.",
    receiverAction: "Review the estimate, change the request, consult pricing details, or start the run.",
    principles: {
      primary: { id: "control", why: "The person can change the request or decide whether to start after seeing the estimate." },
      secondary: { id: "clarity", why: "The estimated time or token cost is visible beside the action." },
    },
  },
  "nx-contextual-resize": {
    primary: "L1",
    dimensions: {
      L1: "The person reviews a proposed layout change while the current arrangement remains in place.",
      L3: "The person reviews a layout suggestion based on a multi-agent workspace's usage pattern.",
      L4: "A team can review a proposed shared layout change before it is applied.",
    },
    spec: "When a stable usage pattern suggests a different workspace layout, the agent proposes the change to the person operating it in a single-agent setup, through a shared UI, and expects them to accept it or keep the current arrangement.",
    interactionSteps: [
      { title: "Notice a stable pattern", description: "Wait for repeated usage that supports a layout suggestion." },
      { title: "Preview the proposed layout", description: "Show the change in a non-blocking card while preserving the current arrangement." },
      { title: "Apply only by choice", description: "Let the person accept or keep the current layout, with a way to revert later." },
    ],
    agentAction: "The agent offers a non-blocking layout suggestion with a preview and leaves the current arrangement unchanged until accepted.",
    receiverAction: "Preview and accept the suggested layout, keep the current arrangement, or revert a change later.",
    principles: {
      primary: { id: "control", why: "The current layout stays in place until the person accepts a change." },
      secondary: { id: "clarity", why: "A preview shows the proposed arrangement before it is applied." },
    },
  },
} satisfies Record<string, SourcePatternMapping>;

export function getSourcePatternMapping(
  v3PatternId: string,
): SourcePatternMapping | undefined {
  return SOURCE_PATTERN_MAPPINGS[v3PatternId as keyof typeof SOURCE_PATTERN_MAPPINGS];
}
