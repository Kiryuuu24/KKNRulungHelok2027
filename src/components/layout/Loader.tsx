import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { gsap } from '../../lib/gsap-setup';
export default function Loader({ onDone }: { onDone: () => void }) {
  const n = useRef<HTMLDivElement>(null), b = useRef<HTMLElement>(null);
  useEffect(() => {
    const o = { v: 0 };
    const tw = gsap.to(o, { v: 100, duration: 1.8, ease: 'power2.out',
      onUpdate: () => { n.current!.textContent = String(Math.round(o.v)); b.current!.style.width = o.v + '%'; },
      onComplete: () => { document.fonts.ready.then(() => setTimeout(onDone, 150)); } });
    return () => { tw.kill(); };
  }, []);
  return (
    <motion.div id="ld" aria-live="polite" initial={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: .8, ease: [.76, 0, .24, 1] }}>
      <div className="lbl">Memuat Desa Rulung Helok</div><div className="n" ref={n}>0</div>
      <div className="bar"><i ref={b} /></div>
    </motion.div>);
}
