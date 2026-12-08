import type { ActivityResponse } from "@/services/activityService";
import { getActivities } from "@/services/activityService";
import { useAppSelector } from "@/store/hooks";
import { useCallback, useEffect, useMemo, useState } from "react";

interface FetchResult {
  key: number;
  data: ActivityResponse[];
  error: string | null;
}

export function useActivities(limit?: number) {
  const token = useAppSelector((state) => state.auth.token);

  const [reloadKey, setReloadKey] = useState(0);
  const [result, setResult] = useState<FetchResult | null>(null);

  const refetch = useCallback(() => setReloadKey((k) => k + 1), []);  

  useEffect(() => {
    if (!token) return;

    let cancelled = false;   

    async function load() {
      try {
        const data = await getActivities();
        if (!cancelled) setResult({ key: reloadKey, data, error: null });
      } catch {
        if (!cancelled) {
          setResult({ key: reloadKey, data: [], error: 'Could not load activities.'});
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    }
  }, [token, reloadKey]);

  const activities = useMemo(() => {
    const sorted = [...(result?.data ?? [])].sort(
      (a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime(),
    );
    return limit ? sorted.slice(0, limit) : sorted;
  }, [result, limit]);

  const loading = result?.key !== reloadKey;
  const error = result?.key === reloadKey ? result.error : null;

  return { activities, loading, error, refetch };
}