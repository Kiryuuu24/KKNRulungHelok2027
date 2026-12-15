import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap-setup';
import { prefersReducedMotion } from '../../hooks/useReducedMotion';
import { scrollToId } from '../../hooks/useLenis';
export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (!ready) return;
    gsap.from('.hero-t h1 em', { yPercent: 105, duration: 1, ease: 'expo.out', stagger: .12 });
    gsap.from('.hero-t .lbl,.hero-t p,.hero-t .cta', { opacity: 0, y: 20, duration: .7, stagger: .1, delay: .4, ease: 'power3.out' });
  }, { scope: root, dependencies: [ready] });
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const move = (e: PointerEvent) => gsap.utils.toArray<SVGElement>('.px svg').forEach(s =>
      gsap.to(s, { x: (e.clientX / innerWidth - .5) * -Number(s.dataset.d), y: (e.clientY / innerHeight - .5) * -Number(s.dataset.d) / 2, duration: .6, ease: 'power3.out' }));
    addEventListener('pointermove', move); return () => removeEventListener('pointermove', move);
  }, { scope: root });
  return (
    <section id="hero" ref={root}>
      <div className="px" aria-hidden>
        <svg data-d="6" viewBox="0 0 1200 600" preserveAspectRatio="none" style={{ height: '80%' }}><path d="M0 300 L200 180 L380 280 L560 120 L760 260 L960 150 L1200 290 V600 H0Z" /></svg>
        <svg data-d="16" viewBox="0 0 1200 400" preserveAspectRatio="none" style={{ height: '55%' }}><path d="M0 220 Q150 120 300 220 T600 200 T900 210 T1200 190 V400 H0Z" /></svg>
        <svg data-d="30" viewBox="0 0 1200 200" preserveAspectRatio="none" style={{ height: '28%' }}><path d="M0 120 Q100 60 200 120 T400 110 T600 120 T800 100 T1000 120 T1200 110 V200 H0Z" /></svg>
      </div>
      <div className="wrap hero-t">
        <div className="lbl"><b>//</b> JANUARI 2027 · 11 MAHASISWA + 1 DPL</div>
        <h1 style={{ marginTop: 16 }}><span><em>KKN UNILA</em></span><span><em style={{ color: 'var(--ac)' }}>RULUNG HELOK</em></span></h1>
        <p>Sebelas mahasiswa Universitas Lampung dan satu dosen pembimbing, satu desa, satu bulan kerja. Di sini tercatat siapa kami dan apa yang sudah dikerjakan.</p>
        <div className="cta"><a className="btn" href="#anggota" onClick={e => scrollToId(e, 'anggota')}>Kenalan sama tim</a><a className="btn g" href="#progress" onClick={e => scrollToId(e, 'progress')}>Lihat progress</a></div>
      </div>
      <div className="scr lbl"><i />SCROLL</div>
    </section>);
}
