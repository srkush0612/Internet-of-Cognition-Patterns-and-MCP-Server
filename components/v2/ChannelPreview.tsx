"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AUDIENCE_LABEL,
  CHANNEL_FACING,
  CHANNEL_LABEL,
  LEVEL_LABEL,
} from "@/lib/v2/levels";
import { MODE_LABEL, getMode } from "@/lib/v2/modes";
import { componentFor, renderingForChannel, componentForSlug } from "@/lib/v2/renderings";
import { SdkPreview, hasSdkPreview } from "@/components/v2/SdkPreview";
import { CapabilityManifestPreview } from "@/components/v2/CapabilityManifestPreview";
import { PresenceBoundaryPreview } from "@/components/v2/PresenceBoundaryPreview";
import { ActivityRecordPreview } from "@/components/v2/ActivityRecordPreview";
import { DeferredDetailPreview } from "@/components/v2/DeferredDetailPreview";
import { DisclosureGradientPreview } from "@/components/v2/DisclosureGradientPreview";
import { LineageViewPreview } from "@/components/v2/LineageViewPreview";
import { CoEditingSurfacePreview } from "@/components/v2/CoEditingSurfacePreview";
import { StructuredFindingPreview } from "@/components/v2/StructuredFindingPreview";
import { CertaintyBoundaryPreview, certaintyBoundarySignal } from "@/components/v2/CertaintyBoundaryPreview";
import { PreActionHandshakePreview } from "@/components/v2/PreActionHandshakePreview";
import { ReviewDialoguePreview } from "@/components/v2/ReviewDialoguePreview";
import { ConcurrentWorkspacePreview } from "@/components/v2/ConcurrentWorkspacePreview";
import { SharedCognitiveStatePreview } from "@/components/v2/SharedCognitiveStatePreview";
import { SDK_SAMPLES } from "@/lib/v2/sdk-samples";
import type { CapabilityManifestData } from "@/vendor/hax/artifacts/capability-manifest/types";
import { getPattern as getResearchEntry } from "@/lib/patterns";
import type { Channel, Pattern } from "@/lib/v2/types";

/**
 * One tab per channel the pattern travels through.
 *
 * Each tab depicts the channel carrying the pattern. Completed patterns can
 * provide their own contextual rendering; unfinished ones use a labeled
 * channel shape until that design is ready.
 */
export function ChannelPreview({ pattern, compact = false, showChannelLabel = false }: { pattern: Pattern; compact?: boolean; showChannelLabel?: boolean }) {
  const channels = pattern.channels.includes("chat_ui")
    ? (["chat_ui", ...pattern.channels.filter((channel) => channel !== "chat_ui")] satisfies Channel[])
    : pattern.channels;
  const [active, setActive] = useState<Channel>(channels[0]);

  const variants = pattern.variants ?? [];
  const params = useSearchParams();
  const requested = params.get("variant");
  const [variantId, setVariantId] = useState<string>(
    () =>
      variants.find((v) => v.id === requested)?.id ??
      variants.find((v) => v.default)?.id ??
      variants[0]?.id ??
      "",
  );
  const variant = variants.find((v) => v.id === variantId);
  const mode = getMode(pattern.mode.primary);
  const responses = pattern.responses ?? mode.responses;

  const trigger = pattern.triggers[0] ?? "";
  const audience = pattern.audience[0];

  const channelDesign = renderingForChannel(pattern.id, active);
  const variantDesign = variant?.rendering
    ? componentForSlug(variant.rendering, active)
    : null;
  const design = variant ? variantDesign : channelDesign;
  const Design = design ? componentFor(design) : undefined;

  // A live component shows when the active variant names one, or, for a
  // pattern with no variants, when the pattern's own implementation does.
  // Only on human-facing channels: an agent-to-agent payload stays the
  // headless record. An ioc variant's v1 design (above) takes precedence.
  const sdkName =
    variant?.sdk_component ??
    (variants.length === 0 ? pattern.implementation?.sdk_component : undefined);
  const showSdk =
    !design &&
    Boolean(sdkName) &&
    hasSdkPreview(sdkName as string) &&
    CHANNEL_FACING[active] === "human";
  const showManifest =
    pattern.id === "capability-manifest" &&
    (active === "settings_panel" || active === "chat_ui");
  const showManifestSignal =
    pattern.id === "capability-manifest" && active === "state_signal";
  // Named by the entry it was drawn as, which for a renamed or merged
  // pattern is not the name at the top of this page.
  const researchName =
    design && design.slug !== pattern.id
      ? getResearchEntry(design.slug)?.title
      : null;
  const usesPreviewTabs = compact || pattern.id === "pre-action-handshake";
  const channelButtons = channels.map((channel) => (
    <button
      key={channel}
      type="button"
      className={usesPreviewTabs ? "v2-preview-tab" : "v2-resp"}
      data-tone={channel === active ? "primary" : undefined}
      aria-pressed={channel === active}
      onClick={() => setActive(channel)}
    >
      {CHANNEL_LABEL[channel]}
    </button>
  ));

  return (
    <div>
      {showChannelLabel ? (
        <div className="v2-preview-channel-group">
          <span>Appears in</span>
          <div className={usesPreviewTabs ? "v2-preview-tabs" : "flex flex-wrap gap-2"}>{channelButtons}</div>
        </div>
      ) : (
        <div className={usesPreviewTabs ? "v2-preview-tabs" : "flex flex-wrap gap-2"}>{channelButtons}</div>
      )}

      {variants.length > 0 ? (
        <div className="mt-4">
          <p className="v2-eyebrow mb-2">
            {pattern.variant_axis ?? "Variants"}
          </p>
          <div className="flex flex-wrap gap-2">
            {variants.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className="v2-resp"
                data-tone={entry.id === variantId ? "primary" : undefined}
                aria-pressed={entry.id === variantId}
                onClick={() => setVariantId(entry.id)}
              >
                {entry.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className={`v2-preview mt-4${pattern.id === "capability-manifest" ? " v2-preview--manifest" : ""}`}>
        {pattern.id === "shared-cognitive-state" ? (
          <SharedCognitiveStatePreview surface={active as "shared_ui" | "chat_ui"} />
        ) : pattern.id === "concurrent-workspace-awareness" ? (
          <ConcurrentWorkspacePreview />
        ) : pattern.id === "structured-finding" ? (
          <div className="v2-preview__frame v2-preview__frame--finding"><StructuredFindingPreview variant={variantId} /></div>
        ) : pattern.id === "certainty-boundary" && active === "settings_panel" ? (
          <div className="v2-preview__frame v2-preview__frame--certainty"><CertaintyBoundaryPreview /></div>
        ) : pattern.id === "certainty-boundary" && active === "state_signal" ? (
          <pre className="v2-code"><code>{certaintyBoundarySignal()}</code></pre>
        ) : pattern.id === "co-editing-surface" ? (
          <div className="v2-preview__frame v2-preview__frame--coedit"><CoEditingSurfacePreview surface={active as "chat_ui" | "shared_ui"} /></div>
        ) : pattern.id === "lineage-view" ? (
          <div className="v2-preview__frame v2-preview__frame--lineage"><LineageViewPreview /></div>
        ) : pattern.id === "disclosure-gradient" ? (
          <div className="v2-preview__frame v2-preview__frame--disclosure"><DisclosureGradientPreview key={active} surface={active as "chat_ui" | "shared_ui"} /></div>
        ) : pattern.id === "deferred-detail" ? (
          <div className="v2-preview__frame v2-preview__frame--deferred"><DeferredDetailPreview surface={active as "chat_ui" | "shared_ui"} /></div>
        ) : pattern.id === "activity-record" ? (
          <div className="v2-preview__frame v2-preview__frame--activity">
            <ActivityRecordPreview surface={active as "chat_ui" | "shared_ui"} variant={variantId} />
          </div>
        ) : pattern.id === "presence-boundary" ? (
          <div className="v2-preview__frame v2-preview__frame--presence"><PresenceBoundaryPreview surface={active} /></div>
        ) : pattern.id === "pre-action-handshake" ? (
          <div className="v2-preview__frame v2-preview__frame--handshake"><PreActionHandshakePreview key={variantId} variant={variantId} /></div>
        ) : pattern.id === "review-as-dialogue" ? (
          <div className="v2-preview__frame v2-preview__frame--review-dialogue"><ReviewDialoguePreview /></div>
        ) : showManifest ? (
          <div className="v2-preview__frame v2-preview__frame--manifest">
            <CapabilityManifestPreview key={active} surface={active} />
          </div>
        ) : design && Design ? (
          <>
            <div className={`v2-preview__frame${pattern.id === "authority-gradient" ? " v2-authority-preview" : ""}`}>
              <Design />
            </div>
            {!compact && pattern.id !== "decision-record" ? <p className="mt-3 text-xs leading-relaxed text-faint">
              The design drawn for this pattern, shown{" "}
              {design.kind === "in-context"
                ? "inside its host surface"
                : "on its own"}
              {researchName ? ` as ${researchName}` : null}. Unchanged from the
              research pages, this restores it here rather than redrawing it.
            </p> : null}
          </>
        ) : showSdk ? (
          <div className="v2-preview__frame">
            <SdkPreview name={sdkName as string} />
          </div>
        ) : showManifestSignal ? (
          <pre className="v2-code"><code>{manifestStateSignal()}</code></pre>
        ) : pattern.id === "authority-gradient" && active === "state_signal" ? (
          <pre className="v2-code"><code>{authorityStateSignal()}</code></pre>
        ) : CHANNEL_FACING[active] === "agent" ? (
          <pre className="v2-code">
            <code>
              {JSON.stringify(
                {
                  channel: active,
                  pattern: pattern.id,
                  mode: pattern.mode.primary,
                  level: pattern.level.primary,
                  from: "agent:sender",
                  to: pattern.audience,
                  opens_with: mode.opens_with,
                  trigger,
                  expects: responses,
                },
                null,
                2,
              )}
            </code>
          </pre>
        ) : active === "settings_panel" ? (
          <div className="v2-preview__frame">
            <p className="v2-eyebrow">{pattern.name}</p>
            <dl className="v2-kv mt-3">
              <dt>Declares</dt>
              <dd>{mode.opens_with}</dd>
              <dt>Set when</dt>
              <dd>{trigger}</dd>
              <dt>Applies to</dt>
              <dd>{LEVEL_LABEL[pattern.level.primary]}</dd>
              <dt>Who changes it</dt>
              <dd>{audience ? AUDIENCE_LABEL[audience] : ", "}</dd>
            </dl>
          </div>
        ) : active === "shared_ui" ? (
          <div className="v2-preview__frame">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
              <p className="text-sm font-semibold text-foreground">
                {pattern.name}
              </p>
              <span className="v2-tag">{MODE_LABEL[pattern.mode.primary]}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-foreground">
              {mode.opens_with}
            </p>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Shown when {lower(trigger)}.
            </p>
            <div className="v2-responses mt-4">
              {responses.map((response) => (
                <span key={response} className="v2-tag">
                  {response}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="v2-preview__frame">
            <p className="v2-eyebrow mb-3">Agent</p>
            <div className="v2-bubble">
              <p className="m-0 font-medium text-foreground">
                {mode.opens_with}
              </p>
              <p className="m-0 mt-1.5 text-muted-foreground">
                Sent when {lower(trigger)}.
              </p>
            </div>
            <div className="v2-responses mt-3">
              {responses.map((response) => (
                <span key={response} className="v2-tag">
                  {response}
                </span>
              ))}
            </div>
          </div>
        )}


        {compact || design || showSdk || showManifest || showManifestSignal || pattern.id === "shared-cognitive-state" || pattern.id === "concurrent-workspace-awareness" || pattern.id === "certainty-boundary" || pattern.id === "structured-finding" || pattern.id === "presence-boundary" || pattern.id === "pre-action-handshake" || pattern.id === "review-as-dialogue" || pattern.id === "deferred-detail" || pattern.id === "disclosure-gradient" || pattern.id === "co-editing-surface" ? null : (
          <p className="mt-3 text-xs leading-relaxed text-faint">
            No design has been drawn for{" "}
            {variant ? `the ${variant.label.toLowerCase()} variant` : "this pattern"}{" "}
            in the {CHANNEL_LABEL[active].toLowerCase()} channel. This is the
            shape of that channel carrying its opening, filled from the
            catalog.
          </p>
        )}
      </div>
      {!compact && pattern.id === "shared-cognitive-state" ? <aside className="v2-preview-guide" aria-label="Preview notes"><h3>Preview notes</h3><ol><li>The shared goal, assumptions, and open question are visible to the team.</li><li>The agent flags evidence that conflicts with the current rollout assumption.</li><li>The launch lead chooses an option and the shared assumption updates.</li></ol></aside> : null}
      {!compact && pattern.id === "concurrent-workspace-awareness" ? (
        <aside className="v2-preview-guide" aria-label="Preview notes">
          <h3>Preview notes</h3>
          <ol>
            <li>The shared document identifies the person’s edit while the agent is working.</li>
            <li>The agent proposes an interpretation; the person can confirm it or choose another.</li>
            <li>The example shows how the selected interpretation changes the agent’s next step.</li>
          </ol>
        </aside>
      ) : null}
      {!compact && pattern.id === "decision-record" ? (
        <aside className="v2-preview-guide" aria-label="Preview notes">
          <h3>Preview notes</h3>
          <ol>
            <li>The open view shows the action, agent reason, alternatives, inputs, and policy before the decision.</li>
            <li>Commit, add context, or decline to seal the record; these preview choices stay local and do not execute the change.</li>
          </ol>
        </aside>
      ) : null}
    </div>
  );
}

function lower(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

function manifestStateSignal(): string {
  const data = SDK_SAMPLES["capability-manifest"].data as CapabilityManifestData;
  const capabilities =
    data.capabilityGroups?.flatMap((group) => group.capabilities) ??
    data.capabilities ??
    [];
  return JSON.stringify(
    {
      type: "capability-manifest",
      agent: {
        name: data.agentName,
        role: data.agentRole,
        tags: data.agentTags?.map(({ label }) => label),
      },
      capabilities: capabilities.map(({ id, name, status, description }) => ({
        id,
        name,
        status,
        description,
      })),
      alerts: data.alerts?.map(({ id, title, description, variant }) => ({
        id,
        title,
        description,
        variant,
      })),
      connection: {
        status: data.connectionStatus,
        sessionId: data.sessionId,
      },
    },
    null,
    2,
  );
}

function authorityStateSignal(): string {
  return JSON.stringify(
    {
      type: "authority-gradient",
      agent: "Finance Agent",
      workflows: [
        { area: "Approve discount", autonomy: "act_and_review", risk: "mid", set_by: "agent" },
        { area: "Escalate to Director", autonomy: "ask_first", risk: "high", set_by: "operator", boundary: "operator_decision" },
        { area: "Compute models", autonomy: "act_alone", risk: "low", set_by: "operator" },
      ],
    },
    null,
    2,
  );
}
