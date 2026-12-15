import type { Metadata } from "next";
import { V3Header } from "@/components/v3/V3Header";
import { StudioWorkspace } from "@/components/v2/StudioWorkspace";
import "@/app/v2.css";

export const metadata: Metadata = {
  title: "Studio | HAX",
  description: "Find a HAX pattern, shape its behavior on a canvas, and export the interaction design.",
};

export default function V3StudioPage() {
  return (
    <div className="v3">
      <V3Header />
      <main className="v2 v2-studio v3-studio">
        <StudioWorkspace catalogHref="/v3/patterns" prototypeHref={null} />
      </main>
    </div>
  );
}
