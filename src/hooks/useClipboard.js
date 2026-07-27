import { useCallback, useState } from 'react';

export function useClipboard(resetMs = 1800) {
  const [copiedId, setCopiedId] = useState(null);

  const copy = useCallback(
    async (id, text) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedId(id);
        window.setTimeout(() => {
          setCopiedId((current) => (current === id ? null : current));
        }, resetMs);
      } catch {
        setCopiedId(null);
      }
    },
    [resetMs],
  );

  return { copiedId, copy };
}
