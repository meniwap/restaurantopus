"use client";

import { useState, useEffect, useCallback } from "react";

export function usePolling<T>(
  url: string,
  options: {
    interval: number;
    enabled: boolean;
  }
) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("שגיאה בטעינת נתונים");
      const json = await res.json();
      setData(json);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "שגיאה");
    } finally {
      setIsLoading(false);
    }
  }, [url]);

  useEffect(() => {
    if (!options.enabled) return;

    fetchData();
    const intervalId = setInterval(fetchData, options.interval);

    return () => clearInterval(intervalId);
  }, [fetchData, options.interval, options.enabled]);

  return { data, isLoading, error, refetch: fetchData };
}
