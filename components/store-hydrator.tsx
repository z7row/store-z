"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store";

export function StoreHydrator() {
  useEffect(() => {
    // Storage can be unavailable (private mode, blocked cookies, embedded
    // previews). Zustand then does not attach `.persist`, so fall back to the
    // in-memory seed data instead of crashing the page.
    const persist = useStore.persist;
    if (persist && typeof persist.rehydrate === "function") {
      Promise.resolve(persist.rehydrate())
        .catch(() => undefined)
        .finally(() => useStore.getState().setHydrated(true));
    } else {
      useStore.getState().setHydrated(true);
    }
  }, []);
  return null;
}
