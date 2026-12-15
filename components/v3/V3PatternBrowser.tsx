"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { type V3PatternCard } from "@/lib/v3/catalog";
import { PATTERN_CATEGORIES, getPatternCategory, getPatternCategoryLabel, type PatternLibraryCategory } from "@/lib/v3/filter-taxonomy";
import { LEVEL_LABEL } from "@/lib/v2/levels";
import type { Level } from "@/lib/v2/types";
import { PATTERN_MERGE_PROPOSALS } from "@/lib/v3/merge-proposals";
import { PATTERN_REMOVAL_PROPOSALS } from "@/lib/v3/removal-proposals";

type DimensionFilter = "all" | Level;
const DIMENSIONS: DimensionFilter[] = ["all", "L1", "L2", "L3", "L4"];
const DIMENSION_SHORT: Record<DimensionFilter, string> = {
  all: "All patterns",
  L1: LEVEL_LABEL.L1,
  L2: "Agent team only",
  L3: "Agent team + one person",
  L4: "Agent team + multiple people",
};

export function V3PatternBrowser({ patterns }: { patterns: V3PatternCard[] }) {
  const [dimension, setDimension] = useState<DimensionFilter>("all");
  const [patternCategory, setPatternCategory] = useState<"all" | PatternLibraryCategory>("all");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedDimension = params.get("dimension");
    const requestedCategory = params.get("category");
    if (DIMENSIONS.some((item) => item === requestedDimension)) setDimension(requestedDimension as DimensionFilter);
    if (PATTERN_CATEGORIES.some((item) => item.id === requestedCategory)) setPatternCategory(requestedCategory as PatternLibraryCategory);
  }, []);

  const eligible = useMemo(() => dimension === "all"
    ? patterns
    : patterns.filter((pattern) => pattern.dimensions?.includes(dimension)), [patterns, dimension]);
  const filtered = useMemo(() => {
    return eligible.filter((pattern) => {
      if (patternCategory !== "all" && getPatternCategory(pattern.id) !== patternCategory) return false;
      return true;
    });
  }, [eligible, patternCategory]);
  const categoryCounts = useMemo(() => new Map(PATTERN_CATEGORIES.map((item) => [
    item.id,
    eligible.filter((pattern) => getPatternCategory(pattern.id) === item.id).length,
  ])), [eligible]);

  return (
    <section className="v3-section v3-section--patterns-body" aria-label="Browse patterns">
      <div className="v3-container">
        <div className="v3-pattern-browser-layout">
          <aside className="v3-pattern-sidebar" aria-label="Pattern filters">
            <section className="v3-pattern-sidebar__section">
              <p className="v3-pattern-control-label">Browse by participants</p>
              <p className="v3-pattern-control-label" id="v3-dimension-filter-label">Who is involved?</p>
              <div className="v3-pattern-dimension-nav" role="radiogroup" aria-labelledby="v3-dimension-filter-label">
                {DIMENSIONS.map((item) => <button key={item} type="button" role="radio" aria-checked={dimension === item} onClick={() => { setDimension(item); setPatternCategory("all"); }}><span>{DIMENSION_SHORT[item]}</span><span className="v3-pattern-category-nav__count">{item === "all" ? patterns.length : patterns.filter((pattern) => pattern.dimensions?.includes(item)).length}</span></button>)}
              </div>
            </section>
            <nav className="v3-pattern-category-nav" aria-labelledby="v3-category-filter-label">
              <p className="v3-pattern-control-label" id="v3-category-filter-label">Categories</p>
              <div className="v3-pattern-category-nav__list">
                <button type="button" aria-pressed={patternCategory === "all"} onClick={() => setPatternCategory("all")}><span>All categories</span><span className="v3-pattern-category-nav__count">{eligible.length}</span></button>
                {PATTERN_CATEGORIES.map((item) => <button key={item.id} type="button" disabled={categoryCounts.get(item.id) === 0} aria-pressed={patternCategory === item.id} onClick={() => setPatternCategory(item.id)}><span>{item.label}</span><span className="v3-pattern-category-nav__count">{categoryCounts.get(item.id) ?? 0}</span></button>)}
              </div>
            </nav>
          </aside>
          <div className="v3-pattern-browser-results">
            <div className="v3-pattern-results-heading"><p aria-live="polite"><strong>{filtered.length}</strong> patterns{patternCategory !== "all" || dimension !== "all" ? ` · filtered from ${dimension === "all" ? patterns.length : patterns.filter((pattern) => pattern.dimensions?.includes(dimension)).length}` : ""}</p>{(patternCategory !== "all" || dimension !== "all") && <button type="button" onClick={() => { setPatternCategory("all"); setDimension("all"); }}>Clear filters</button>}</div>
            {filtered.length ? <div className="v3-patterns-grid">{filtered.map((pattern) => <PatternCard key={pattern.id} pattern={pattern} />)}</div> : <p className="v3-patterns-empty">No patterns match these filters. Clear the filters to see all patterns.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

function PatternCard({ pattern }: { pattern: V3PatternCard }) {
  const mergeTarget = PATTERN_MERGE_PROPOSALS[pattern.id];
  const removalReason = PATTERN_REMOVAL_PROPOSALS[pattern.id];
  return <Link href={pattern.href ?? "/v3/patterns"} className="v3-pattern-card v3-pattern-card--linked">
    <div className="v3-pattern-card__head"><span className="v3-pattern-card__category">{getPatternCategoryLabel(pattern.id)}</span>{mergeTarget && <span className="v3-pattern-card__badge v3-pattern-card__badge--merge">To merge</span>}{removalReason && <span className="v3-pattern-card__badge v3-pattern-card__badge--merge">To remove</span>}</div>
    <h3>{pattern.name}</h3>
    <p>{pattern.summary}</p>
    {mergeTarget && <div className="v3-pattern-card__note">To merge into {mergeTarget.name}</div>}
    {removalReason && <div className="v3-pattern-card__note">{removalReason}</div>}
    <div className="v3-pattern-card__meta"><span className="v3-pattern-card__link">Open pattern ↗</span></div>
  </Link>;
}
