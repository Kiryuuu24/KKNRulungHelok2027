import { useCallback, useRef, useState } from 'react';
// State karakter aktif terpusat + guard "sedang transisi" (input saat transisi diabaikan).
export function useCharacterSelect(total: number) {
  const [s, set] = useState({ index: 0, dir: 1 });
  const busy = useRef(false), cur = useRef(0);
  const go = useCallback((to: number, d?: number) => {
    if (busy.current || to === cur.current || to < 0 || to >= total) return;
    busy.current = true;
    const dir = d ?? (to > cur.current ? 1 : -1);
    cur.current = to; set({ index: to, dir });
    setTimeout(() => (busy.current = false), 650);
  }, [total]);
  const next = useCallback(() => go(cur.current + 1, 1), [go]);
  const prev = useCallback(() => go(cur.current - 1, -1), [go]);
  return { ...s, go, next, prev };
}
