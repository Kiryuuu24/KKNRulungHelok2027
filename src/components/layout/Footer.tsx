import { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsap-setup';
import { getLenis } from '../../hooks/useLenis';
import { prefersReducedMotion } from '../../hooks/useReducedMotion';
// Marquee: kecepatan bereaksi ke kecepatan scroll Lenis.
export default function Footer() {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let x = 0;
    const f = () => { x -= 1 + Math.abs(getLenis()?.velocity || 0) * .6; const w = el.current!.scrollWidth / 2; if (-x > w) x += w; el.current!.style.transform = `translate3d(${x}px,0,0)`; };
    gsap.ticker.add(f); return () => gsap.ticker.remove(f);
  }, []);
  return (<>
    <div className="mq" aria-hidden><div ref={el}>{Array.from({ length: 8 }, (_, i) => <span key={i}>RULUNG HELOK<span>✦</span></span>)}</div></div>
    <footer><span><img src="/images/logo-kkn.jpeg" alt="Logo kkn unila 2027" style={{ height: 32, width: 'auto', marginRight: 8, verticalAlign: 'middle' }} />KKN Universitas Lampung 2027</span><span>© 2027 Tim KKN Rulung Helok</span></footer></>);
}
