import { useState, useEffect, useCallback } from 'react';
import { fetchToday, toggleHabit, resetDay } from '../api/habits';

const toDateStr = (d = new Date()) => d.toISOString().slice(0, 10);

export function useHabits() {
  const today = toDateStr();
  const [habits, setHabits] = useState({});
  const [streaks, setStreaks] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchToday(today);
      setHabits(data.habits || {});
      setStreaks(data.streaks || {});
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [today]);

  useEffect(() => {
    load();
  }, [load]);

  const toggle = useCallback(
    async (habitId) => {
      // Optimistic update
      setHabits((prev) => ({ ...prev, [habitId]: !prev[habitId] }));
      try {
        const data = await toggleHabit(today, habitId);
        setHabits(data.habits || {});
        setStreaks((prev) => ({
          ...prev,
          [habitId]: data.streak,
        }));
      } catch (e) {
        // Revert on failure
        setHabits((prev) => ({ ...prev, [habitId]: !prev[habitId] }));
        setError(e.message);
      }
    },
    [today]
  );

  const reset = useCallback(async () => {
    try {
      await resetDay(today);
      setHabits({});
    } catch (e) {
      setError(e.message);
    }
  }, [today]);

  return { habits, streaks, loading, error, toggle, reset, reload: load };
}
