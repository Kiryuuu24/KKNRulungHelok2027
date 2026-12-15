import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ScrollTrigger } from '../../lib/gsap-setup';
import gallery from '../../data/gallery.json';
const bg = (c: string) => ({ '--g': `linear-gradient(145deg,${c},#F6FAFF)` } as React.CSSProperties);
export default function Gallery() {
  const [i, setI] = useState<number | null>(null), n = gallery.length;
  useEffect(() => { ScrollTrigger.refresh(); }, []);
  useEffect(() => {
    if (i === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setI(null); if (e.key === 'ArrowLeft') setI((i + n - 1) % n); if (e.key === 'ArrowRight') setI((i + 1) % n); };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, [i, n]);
  const g = i === null ? null : gallery[i];
  return (
    <section id="galeri"><div className="wrap"><div className="lbl"><b>//</b> GALERI</div><h2 style={{ marginTop: 16 }}>Dokumentasi</h2>
      <div className="gal">{gallery.map((x, k) => <motion.button key={x.id} layoutId={x.id} style={bg(x.warna)} aria-label={'Buka foto: ' + x.judul} onClick={() => setI(k)}>{x.foto && <img src={x.foto} alt={x.judul} loading="lazy" draggable={false} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />}<span>{x.judul}</span></motion.button>)}</div></div>
      <AnimatePresence>{g && (
        <motion.div id="lb" className="on" role="dialog" aria-modal="true" aria-label="Foto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setI(null)}>
          <button className="x" onClick={() => setI(null)}>Tutup</button>
          <button className="arr p" aria-label="Foto sebelumnya" onClick={e => { e.stopPropagation(); setI((i! + n - 1) % n); }}>‹</button>
          <motion.div key={g.id} layoutId={g.id} className="im" style={bg(g.warna)} drag="x" dragSnapToOrigin onClick={e => e.stopPropagation()}
            onDragEnd={(_, d) => { if (Math.abs(d.offset.x) > 80) setI((i! + (d.offset.x < 0 ? 1 : n - 1)) % n); }}>
            {g.foto && <img src={g.foto} alt={g.judul} draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />}
          </motion.div>
          <button className="arr n" aria-label="Foto berikutnya" onClick={e => { e.stopPropagation(); setI((i! + 1) % n); }}>›</button>
          <div className="cap">{i! + 1} / {n} · {g.judul}</div>
        </motion.div>)}</AnimatePresence>
    </section>);
}
