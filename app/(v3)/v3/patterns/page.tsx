import type { Metadata } from "next";
import { V3Header } from "@/components/v3/V3Header";
import { V3Footer } from "@/components/v3/V3Footer";
import { V3PatternBrowser } from "@/components/v3/V3PatternBrowser";
import { getV3FrontendPatterns } from "@/lib/v3/frontend-catalog";

export const metadata: Metadata = {
  title: "The pattern library | HAX",
  description: "Browse HAX patterns by the people and agents involved, across categories and product surfaces.",
};

export default function V3PatternsPage() {
  const patterns = getV3FrontendPatterns();
  return (
    <div className="v3">
      <V3Header />
      <main>
        <section className="v3-section v3-section--patterns-head">
          <div className="v3-container">
            <p className="v3-eyebrow">The pattern library</p>
            <h1 className="v3-patterns-title">Find the right pattern.</h1>
            <p className="v3-patterns-intro">Explore patterns by who is involved: one agent, agent teams, and the people working with them. Patterns can appear in more than one participant dimension.</p>
          </div>
        </section>
        <V3PatternBrowser patterns={patterns} />
      </main>
      <V3Footer />
    </div>
  );
}
