"use client";

import { useEffect } from "react";
import { useMobileStore } from "@/lib/mobile/store";

export function MobileStoreHydrator() {
  const hydrated = useMobileStore((state) => state.hydrated);
  const setHydrated = useMobileStore((state) => state.setHydrated);

  useEffect(() => {
    const hydrate = async () => {
      await useMobileStore.persist.rehydrate();
      setHydrated(true);
    };
    if (!hydrated) void hydrate();
  }, [hydrated, setHydrated]);

  return null;
}
