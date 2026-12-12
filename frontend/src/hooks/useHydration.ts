import { useCallback, useEffect, useState } from 'react';
import { useAppSelector } from '@/store/hooks';
import { addWater, getHydration, type HydrationSummary } from '@/services/hydrationService';
import { toLocalDate, toLocalDateTime } from '@/utils/date';

export function useHydration() {
  const token = useAppSelector((state) => state.auth.token);

  const [summary, setSummary] = useState<HydrationSummary | null>(null);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return; 

    let cancelled = false;

    async function load() {
      try {
        const data = await getHydration(toLocalDate(new Date()));
        if (!cancelled) setSummary(data);
      } catch {
        if (!cancelled) setError('Could not load hydration.');
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [token]);

  const add = useCallback(async (amountMl: number) => {
    setAdding(true);
    setError(null);
    try {      
      setSummary(await addWater(amountMl, toLocalDateTime(new Date())));
    } catch {
      setError('Could not add water. Please try again.');
    } finally {
      setAdding(false);
    }
  }, []);

  const loading = summary === null && error === null;

  return { summary, loading, adding, error, add };
}