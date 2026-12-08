"use client";

import { useEffect, useState } from "react";
import { earlyBird } from "@/config/business";

export type EarlyBirdState = {
  enabled: boolean;
  /** true once real order data has been read from the server. */
  live: boolean;
  open: boolean;
  cap: number;
  remaining?: number;
};

const initial: EarlyBirdState = { enabled: earlyBird.enabled, live: false, open: earlyBird.enabled, cap: earlyBird.cap };
let cache: Promise<EarlyBirdState> | null = null;

/** Reads the genuine early bird allocation from /api/early-bird (one request per page load). */
export function useEarlyBird(): EarlyBirdState {
  const [state, setState] = useState(initial);
  useEffect(() => {
    if (!earlyBird.enabled) return;
    cache ??= fetch("/api/early-bird", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : initial))
      .catch(() => initial);
    let alive = true;
    cache.then((s) => alive && setState({ ...initial, ...s }));
    return () => {
      alive = false;
    };
  }, []);
  return state;
}
