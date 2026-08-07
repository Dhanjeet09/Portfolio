"use client";

import { useEffect, useState } from "react";

/**
 * Graceful-degradation check: `true` once the model responds with a success
 * status, `false` when it 404s (or the request fails), `null` while checking.
 */
export function useModelAvailable(url: string) {
  const [available, setAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(url, { method: "HEAD" })
      .then((res) => {
        if (!cancelled) setAvailable(res.ok);
      })
      .catch(() => {
        if (!cancelled) setAvailable(false);
      });
    return () => {
      cancelled = true;
    };
  }, [url]);

  return available;
}
