import { useCallback, useState } from 'react';

export function useLocalSet(key) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  });

  const persist = useCallback(
    (next) => {
      setItems(next);
      localStorage.setItem(key, JSON.stringify([...next]));
    },
    [key],
  );

  const toggle = useCallback(
    (id) => {
      const next = new Set(items);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      persist(next);
    },
    [items, persist],
  );

  const add = useCallback(
    (id) => {
      if (items.has(id)) return;
      const next = new Set(items);
      next.add(id);
      persist(next);
    },
    [items, persist],
  );

  return { items, toggle, add, has: (id) => items.has(id), size: items.size };
}
