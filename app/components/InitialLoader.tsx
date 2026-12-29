"use client";

import { useEffect, useState } from "react";
import HroubGlyph from "./HroubGlyph";
import "./hroub-loader.css";

const MIN_SHOW_MS = 1270;
const MAX_SHOW_MS = 1750;
const EXIT_MS = 740;

type Phase = "show" | "hide" | "gone";

/** Plays only on initial layout mount, not on each route suspense fallback. */
export default function InitialLoader() {
  const [phase, setPhase] = useState<Phase>("show");

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let cancelled = false;
    let exiting = false;
    let readyTimer: number | undefined;
    let exitTimer: number | undefined;

    const exit = () => {
      if (cancelled || exiting) return;
      exiting = true;
      window.clearTimeout(readyTimer);
      if (reduced) {
        setPhase("gone");
        return;
      }
      setPhase("hide");
      // A timer, not transitionend alone, guarantees removal even on interrupted animations.
      exitTimer = window.setTimeout(() => {
        if (!cancelled) setPhase("gone");
      }, EXIT_MS + 50);
    };

    const ready = () => {
      if (cancelled || exiting) return;
      window.clearTimeout(readyTimer);
      const wait = reduced ? 0 : Math.max(0, MIN_SHOW_MS - (performance.now() - start));
      readyTimer = window.setTimeout(exit, wait);
    };

    const maxTimer = window.setTimeout(exit, reduced ? 250 : MAX_SHOW_MS);
    if (document.readyState !== "loading") ready();
    else document.addEventListener("DOMContentLoaded", ready, { once: true });

    return () => {
      cancelled = true;
      window.clearTimeout(maxTimer);
      window.clearTimeout(readyTimer);
      window.clearTimeout(exitTimer);
      document.removeEventListener("DOMContentLoaded", ready);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div className="hroub-initial-loader" data-phase={phase} role="status" aria-label="Loading HROUB">
      <div className="hroub-loader-panel hroub-loader-panel--left" aria-hidden="true">
        <div className="hroub-loader-panel-inner">
          <HroubGlyph className="hroub-loader-panel-logo" />
        </div>
      </div>
      <div className="hroub-loader-panel hroub-loader-panel--right" aria-hidden="true">
        <div className="hroub-loader-panel-inner">
          <HroubGlyph className="hroub-loader-panel-logo" />
        </div>
      </div>
      <div className="hroub-loader-assembly" aria-hidden="true">
        <div className="hroub-loader-assembly-mark">
          <HroubGlyph className="hroub-loader-piece hroub-loader-piece--left" />
          <HroubGlyph className="hroub-loader-piece hroub-loader-piece--right" />
          <HroubGlyph className="hroub-loader-piece hroub-loader-piece--ribbon" />
          <HroubGlyph className="hroub-loader-piece hroub-loader-piece--whole" />
        </div>
      </div>
    </div>
  );
}
