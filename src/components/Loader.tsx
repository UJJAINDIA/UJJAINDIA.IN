"use client";

import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";

/** Brief branded intro on the first visit of a session only. Pure CSS fallback: content is never blocked for long. */
export function Loader() {
  const [state, setState] = useState<"show" | "leaving" | "gone">("show");
  useEffect(() => {
    let seen: string | null = "1";
    try {
      seen = sessionStorage.getItem("uj-intro");
      sessionStorage.setItem("uj-intro", "1");
    } catch {
      /* storage unavailable: skip the intro */
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      setState("gone");
      return;
    }
    const t1 = setTimeout(() => setState("leaving"), 900);
    const t2 = setTimeout(() => setState("gone"), 1500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);
  if (state === "gone") return null;
  return (
    <div className={`loader${state === "leaving" ? " is-leaving" : ""}`} aria-hidden="true">
      <div className="loader__mark">
        <LogoMark size={56} />
      </div>
    </div>
  );
}
