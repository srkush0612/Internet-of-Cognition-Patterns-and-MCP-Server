"use client";

import { useEffect, useRef, useState } from "react";

type View = "live" | "context";

function syncPreviewFonts(frame: HTMLIFrameElement) {
  const preview = frame.contentDocument;
  if (!preview) return;

  // Iframes do not inherit the host's next/font faces or family variables.
  const fonts = preview.createElement("style");
  fonts.dataset.previewFonts = "";
  fonts.textContent = Array.from(document.styleSheets).flatMap((sheet) => {
    try {
      return Array.from(sheet.cssRules)
        .filter((rule) => rule.type === CSSRule.FONT_FACE_RULE)
        .map((rule) => rule.cssText);
    } catch {
      // Cross-origin stylesheets cannot be read; bundled fonts are same-origin.
      return [];
    }
  }).join("\n");
  preview.querySelector("style[data-preview-fonts]")?.remove();
  preview.head.append(fonts);

  const host = getComputedStyle(frame);
  const root = preview.documentElement.style;
  root.setProperty("--font-body", host.getPropertyValue("--font-sans"));
  root.setProperty("--font-display", host.getPropertyValue("--font-sans"));
  root.setProperty("--font-mono", host.getPropertyValue("--font-mono-code"));
}

export function V3SourcePatternPreview({
  sourceId,
  name,
  view,
  template,
}: {
  sourceId: string;
  name: string;
  view: View;
  template?: string;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(view === "live" ? 330 : 650);

  useEffect(() => {
    if (frame.current?.contentDocument?.readyState === "complete") {
      syncPreviewFonts(frame.current);
    }
  }, [sourceId, view, template]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== location.origin || event.source !== frame.current?.contentWindow) return;
      if (event.data?.type !== "hax-pattern-preview-height" || event.data.view !== view) return;
      const nextHeight = Number(event.data.height);
      if (Number.isFinite(nextHeight)) setHeight(Math.max(220, Math.min(nextHeight, 1400)));
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [view]);

  return (
    <iframe
      ref={frame}
      className="v3-source-preview"
      key={`${sourceId}-${view}-${template ?? "all"}`}
      src={`/v3-pattern-reference/preview.html?id=${encodeURIComponent(sourceId)}&view=${view}${template ? `&template=${encodeURIComponent(template)}` : ""}`}
      title={`${name}: ${view === "live" ? "live preview" : "in-context examples"}`}
      loading="lazy"
      onLoad={(event) => syncPreviewFonts(event.currentTarget)}
      style={{ height }}
    />
  );
}
