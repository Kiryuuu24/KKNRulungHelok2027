import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../lib/gsap-setup';
import { prefersReducedMotion } from './useReducedMotion';
let instance: Lenis | null = null;
export const getLenis = () => instance;
// Klik anchor (#id) -> scroll halus lewat Lenis; tanpa Lenis (reduced motion) jatuh ke scroll native.
export function scrollToId(e: { preventDefault(): void }, id: string) {
  const el = document.getElementById(id); if (!el) return;
  e.preventDefault();
  if (instance) instance.scrollTo(el, { offset: -64, duration: 1.4 });
  else el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}
// Lenis dijalankan lewat gsap.ticker (satu sumber ticker) dan disinkronkan ke ScrollTrigger.
export function useLenis() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = (instance = new Lenis());
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    const refresh = () => ScrollTrigger.refresh();
    addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    return () => { gsap.ticker.remove(raf); removeEventListener('load', refresh); lenis.destroy(); instance = null; };
  }, []);
}
