import { useEffect, useRef } from 'react';
import { Stage3D, Member } from '../../lib/stage3d';
import { prefersReducedMotion } from '../../hooks/useReducedMotion';
export default function CharacterStage({ member, index, dir }: { member: Member; index: number; dir: number }) {
  const cv = useRef<HTMLCanvasElement>(null), st = useRef<Stage3D | null>(null), prev = useRef(-1), cur = useRef(member);
  cur.current = member;
  useEffect(() => {
    const c = cv.current!, stage = (st.current = new Stage3D(c, prefersReducedMotion()));
    const host = c.parentElement!;
    const ro = new ResizeObserver(() => stage.resize()); ro.observe(host); stage.resize();
    const io = new IntersectionObserver(es => (stage.vis = es[0].isIntersecting)); io.observe(host);
    const move = (e: PointerEvent) => { const r = host.getBoundingClientRect(); stage.tx = (e.clientX - r.left) / r.width - .5; stage.ty = (e.clientY - r.top) / r.height - .5; };
    host.addEventListener('pointermove', move);
    document.fonts?.ready.then(() => stage.setChar(cur.current, 0));
    return () => { ro.disconnect(); io.disconnect(); host.removeEventListener('pointermove', move); stage.dispose(); st.current = null; };
  }, []);
  useEffect(() => {
    const d = prev.current === -1 || prev.current === index ? 0 : dir; // ganti foto / render awal = instan
    prev.current = index; st.current?.setChar(member, d);
  }, [member, index]);
  return <canvas ref={cv} className="cv" aria-hidden />;
}
